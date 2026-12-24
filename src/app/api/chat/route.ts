import { NextResponse } from "next/server";
import { buildChatSystemPrompt } from "@/lib/chat-prompt";
import { getSiteUrl } from "@/lib/seo";
import type { Locale } from "@/types/content";

const DEFAULT_PRIMARY_MODEL = "gemini-3.8-flash";
const FALLBACK_MODEL = "gemini-3.5-flash-lite";
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_ITEM_LENGTH = 1000;
const TOTAL_TIMEOUT_MS = 20_000;
const PER_MINUTE_LIMIT = 10;
const PER_DAY_LIMIT = 50;
const RETRYABLE_STATUSES = new Set([404, 408, 429, 500, 503]);

interface RateBucket {
  minuteCount: number;
  minuteResetAt: number;
  dayCount: number;
  dayResetAt: number;
}

// Note: In-memory rate limiting works on a single Node.js server instance.
// On multi-instance serverless hosting, replace with a shared store (e.g. Redis).
const rateStore = new Map<string, RateBucket>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateStore.get(ip);

  if (!existing) {
    rateStore.set(ip, {
      minuteCount: 1,
      minuteResetAt: now + 60_000,
      dayCount: 1,
      dayResetAt: now + 86_400_000,
    });
    return true;
  }

  if (now >= existing.minuteResetAt) {
    existing.minuteCount = 0;
    existing.minuteResetAt = now + 60_000;
  }
  if (now >= existing.dayResetAt) {
    existing.dayCount = 0;
    existing.dayResetAt = now + 86_400_000;
  }

  if (
    existing.minuteCount >= PER_MINUTE_LIMIT ||
    existing.dayCount >= PER_DAY_LIMIT
  ) {
    return false;
  }

  existing.minuteCount += 1;
  existing.dayCount += 1;
  return true;
}

function isAllowedOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return false;
  }

  let originHost: string;
  try {
    originHost = new URL(originHeader).host;
  } catch {
    return false;
  }

  const requestHost =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (requestHost && originHost === requestHost) {
    return true;
  }

  try {
    const configuredHost = new URL(getSiteUrl()).host;
    if (originHost === configuredHost) {
      return true;
    }
  } catch {
    // Ignore invalid configured URL
  }

  return false;
}

interface IncomingHistoryItem {
  role: string;
  content: string;
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
}

async function callGeminiModel({
  model,
  apiKey,
  systemPrompt,
  contents,
  signal,
}: {
  model: string;
  apiKey: string;
  systemPrompt: string;
  contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }>;
  signal: AbortSignal;
}): Promise<{ ok: boolean; status: number; text?: string }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: systemPrompt }],
      },
      contents,
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 500,
      },
    }),
    signal,
  });

  if (!response.ok) {
    return { ok: false, status: response.status };
  }

  const data = (await response.json()) as GeminiResponse;
  const reply = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!reply) {
    return { ok: false, status: 502 };
  }

  return { ok: true, status: 200, text: reply };
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Chat service unavailable" },
      { status: 503 },
    );
  }

  let body: {
    message?: unknown;
    history?: unknown;
    locale?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const rawMessage =
    typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage || rawMessage.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: "Invalid message" }, { status: 400 });
  }

  const locale: Locale = body.locale === "ar" ? "ar" : "en";

  const sanitizedHistory: Array<{
    role: "user" | "model";
    parts: Array<{ text: string }>;
  }> = [];

  if (Array.isArray(body.history)) {
    const recent = body.history.slice(-MAX_HISTORY_ITEMS);
    for (const item of recent) {
      if (!item || typeof item !== "object") continue;
      const candidate = item as IncomingHistoryItem;
      if (candidate.role !== "user" && candidate.role !== "assistant") continue;
      if (typeof candidate.content !== "string") continue;
      const trimmed = candidate.content.trim().slice(0, MAX_HISTORY_ITEM_LENGTH);
      if (!trimmed) continue;
      sanitizedHistory.push({
        role: candidate.role === "assistant" ? "model" : "user",
        parts: [{ text: trimmed }],
      });
    }
  }

  const contents = [
    ...sanitizedHistory,
    { role: "user" as const, parts: [{ text: rawMessage }] },
  ];

  const primaryModel =
    process.env.GEMINI_MODEL?.trim() || DEFAULT_PRIMARY_MODEL;
  const systemPrompt = await buildChatSystemPrompt(locale);

  const deadline = Date.now() + TOTAL_TIMEOUT_MS;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TOTAL_TIMEOUT_MS);

  try {
    let result = await callGeminiModel({
      model: primaryModel,
      apiKey,
      systemPrompt,
      contents,
      signal: controller.signal,
    });

    if (
      !result.ok &&
      RETRYABLE_STATUSES.has(result.status) &&
      primaryModel !== FALLBACK_MODEL &&
      Date.now() < deadline - 1000
    ) {
      result = await callGeminiModel({
        model: FALLBACK_MODEL,
        apiKey,
        systemPrompt,
        contents,
        signal: controller.signal,
      });
    }

    if (!result.ok || !result.text) {
      return NextResponse.json(
        { error: "Failed to generate response" },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply: result.text });
  } catch (error) {
    const isAbort = error instanceof Error && error.name === "AbortError";
    if (isAbort && primaryModel !== FALLBACK_MODEL && Date.now() < deadline) {
      const fallbackController = new AbortController();
      const remainingMs = Math.max(1000, deadline - Date.now());
      const fallbackTimer = setTimeout(
        () => fallbackController.abort(),
        remainingMs,
      );
      try {
        const fallbackResult = await callGeminiModel({
          model: FALLBACK_MODEL,
          apiKey,
          systemPrompt,
          contents,
          signal: fallbackController.signal,
        });
        if (fallbackResult.ok && fallbackResult.text) {
          return NextResponse.json({ reply: fallbackResult.text });
        }
      } catch {
        // Return generic error below
      } finally {
        clearTimeout(fallbackTimer);
      }
    }

    return NextResponse.json(
      { error: "Chat request timed out or failed" },
      { status: 504 },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
