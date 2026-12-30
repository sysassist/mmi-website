import { NextResponse } from "next/server";
import { siteConfig } from "@/content/site";
import { getSiteUrl } from "@/lib/seo";

const RESEND_API_URL = "https://api.resend.com/emails";
const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MIN_SUBMIT_MS = 2000;
const REQUEST_TIMEOUT_MS = 10_000;
const PER_MINUTE_LIMIT = 5;
const PER_DAY_LIMIT = 20;

const NAME_PATTERN = /^[\p{L}\p{M}\s.'-]+$/u;
const PHONE_FORMAT_PATTERN = /^\+?[\d\s()-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function normalizeArabicDigits(value: string): string {
  return value
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(request);
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim().replace(/^['"]|['"]$/g, "");
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service is not configured" },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const {
    name,
    company,
    phone,
    email,
    requirement,
    locale,
    website,
    loadedAt,
    turnstileToken,
  } = body as {
    name?: unknown;
    company?: unknown;
    phone?: unknown;
    email?: unknown;
    requirement?: unknown;
    locale?: unknown;
    website?: unknown;
    loadedAt?: unknown;
    turnstileToken?: unknown;
  };
  const cleanLocale = locale === "ar" ? "ar" : "en";

  // Silent drop for honeypot bots
  if (typeof website === "string" && website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  // Reject instant automated submissions (< 2s)
  if (
    typeof loadedAt === "number" &&
    loadedAt > 0 &&
    Date.now() - loadedAt < MIN_SUBMIT_MS
  ) {
    return NextResponse.json(
      { error: "Submission too fast" },
      { status: 400 },
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim().replace(
    /^['"]|['"]$/g,
    "",
  );
  if (turnstileSecret) {
    const token =
      typeof turnstileToken === "string" ? turnstileToken.trim() : "";
    if (!token) {
      return NextResponse.json(
        { error: "Security verification required" },
        { status: 400 },
      );
    }

    const verifyController = new AbortController();
    const verifyTimer = setTimeout(() => verifyController.abort(), 5000);
    try {
      const formBody = new URLSearchParams({
        secret: turnstileSecret,
        response: token,
        ...(ip !== "unknown" ? { remoteip: ip } : {}),
      });
      const verifyRes = await fetch(TURNSTILE_VERIFY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formBody.toString(),
        signal: verifyController.signal,
      });
      const verifyData = (await verifyRes.json().catch(() => ({}))) as {
        success?: boolean;
      };
      if (!verifyRes.ok || !verifyData.success) {
        return NextResponse.json(
          { error: "Security verification failed" },
          { status: 400 },
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Security verification unavailable" },
        { status: 503 },
      );
    } finally {
      clearTimeout(verifyTimer);
    }
  }

  const cleanName = typeof name === "string" ? name.trim().slice(0, 80) : "";
  const cleanCompany =
    typeof company === "string" ? company.trim().slice(0, 100) : "";
  const cleanPhone =
    typeof phone === "string"
      ? normalizeArabicDigits(phone).trim().slice(0, 20)
      : "";
  const cleanEmail =
    typeof email === "string" ? email.trim().slice(0, 120) : "";
  const cleanRequirement =
    typeof requirement === "string" ? requirement.trim().slice(0, 1000) : "";

  if (!cleanName || !NAME_PATTERN.test(cleanName)) {
    return NextResponse.json({ error: "Invalid name" }, { status: 400 });
  }

  const digitsOnly = cleanPhone.replace(/\D/g, "");
  if (
    !cleanPhone ||
    !PHONE_FORMAT_PATTERN.test(cleanPhone) ||
    digitsOnly.length < 8 ||
    digitsOnly.length > 15
  ) {
    return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
  }

  if (cleanEmail && !EMAIL_PATTERN.test(cleanEmail)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  if (!cleanRequirement || cleanRequirement.length < 10) {
    return NextResponse.json(
      { error: "Invalid requirement" },
      { status: 400 },
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "MMI Website <onboarding@resend.dev>";
  const configuredRecipients = (process.env.RESEND_TO_EMAIL ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const toEmails =
    configuredRecipients.length > 0
      ? configuredRecipients
      : [siteConfig.contact.email];

  const companyDisplay = cleanCompany || "Not provided";
  const emailDisplay = cleanEmail || "Not provided";

  const textBody = [
    "New Website Enquiry — Mohamed Murad International (MMI)",
    "",
    `Name: ${cleanName}`,
    `Company: ${companyDisplay}`,
    `Phone / WhatsApp: ${cleanPhone}`,
    `Email: ${emailDisplay}`,
    "",
    "Requirement:",
    cleanRequirement,
  ].join("\n");

  const siteUrl = getSiteUrl();
  const logoUrl = siteUrl.startsWith("https://")
    ? `${siteUrl}/assets/logo/mmi-mark.png`
    : "https://mohdmurad.com/assets/logo/mmi-mark.png";

  const wrapEmailLayout = (innerHtml: string, footerNote: string, dir: "ltr" | "rtl" = "ltr") => `
    <div dir="${dir}" style="background-color: #f4f5f7; padding: 16px 8px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #0e0e10;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 16px rgba(11, 31, 58, 0.08);">
        <div dir="ltr" style="background-color: #ffffff; padding: 16px 20px; border-bottom: 3px solid #b8975a;">
          <table style="border-collapse: collapse;">
            <tr>
              <td style="vertical-align: middle; padding-right: 10px;">
                <img src="${logoUrl}" alt="MMI" style="display: block; height: 28px; width: auto;" />
              </td>
              <td style="vertical-align: middle;">
                <p style="margin: 0; font-family: Georgia, 'Times New Roman', serif; color: #0b1f3a; font-size: 15px; font-weight: 700; line-height: 1.25;">Mohamed Murad International</p>
                <p style="margin: 2px 0 0; color: #7a5f2c; font-size: 11px; font-weight: 600; line-height: 1.25;">Riyada Certified · Oman</p>
              </td>
            </tr>
          </table>
        </div>
        ${innerHtml}
        <div style="background-color: #f8fafc; padding: 14px 20px; border-top: 1px solid #e2e8f0; text-align: center;">
          <p style="margin: 0; font-size: 12px; color: #64748b;">${escapeHtml(footerNote)}</p>
        </div>
      </div>
    </div>
  `;

  const htmlBody = wrapEmailLayout(
    `
      <div style="padding: 20px 20px 24px;">
        <p style="margin: 0 0 14px; font-size: 11px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: #7a5f2c;">New Enquiry</p>
        <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 11px 12px 11px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #64748b; width: 108px; vertical-align: top;">Name</td>
            <td style="padding: 11px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #0b1f3a; word-break: break-word; overflow-wrap: anywhere;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding: 11px 12px 11px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #64748b; vertical-align: top;">Company</td>
            <td style="padding: 11px 0; border-bottom: 1px solid #f1f5f9; color: #0e0e10; word-break: break-word; overflow-wrap: anywhere;">${escapeHtml(companyDisplay)}</td>
          </tr>
          <tr>
            <td style="padding: 11px 12px 11px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #64748b; vertical-align: top;">Phone / WhatsApp</td>
            <td style="padding: 11px 0; border-bottom: 1px solid #f1f5f9; word-break: break-word; overflow-wrap: anywhere;" dir="ltr">
              <a href="tel:${escapeHtml(cleanPhone)}" style="color: #0b1f3a; font-weight: 600; text-decoration: none;">${escapeHtml(cleanPhone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 11px 12px 11px 0; font-weight: 600; color: #64748b; vertical-align: top;">Email</td>
            <td style="padding: 11px 0; word-break: break-word; overflow-wrap: anywhere;" dir="ltr">
              ${
                cleanEmail
                  ? `<a href="mailto:${escapeHtml(cleanEmail)}" style="color: #0b1f3a; font-weight: 600; text-decoration: underline; word-break: break-all; overflow-wrap: anywhere;">${escapeHtml(cleanEmail)}</a>`
                  : `<span style="color: #64748b;">Not provided</span>`
              }
            </td>
          </tr>
        </table>

        <div style="margin-top: 20px; background-color: #f8f6f1; border-left: 4px solid #b8975a; border-radius: 6px; padding: 14px 16px;">
          <p style="margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #7a5f2c;">Requirement</p>
          <p style="margin: 0; white-space: pre-wrap; word-break: break-word; line-height: 1.65; font-size: 14px; color: #0e0e10;">${escapeHtml(cleanRequirement)}</p>
        </div>
      </div>
    `,
    "Sent from the Mohamed Murad International website contact form",
  );

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        from: fromEmail,
        to: toEmails,
        ...(cleanEmail ? { reply_to: cleanEmail } : {}),
        subject: `New Enquiry from ${cleanName}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errBody = (await response.json().catch(() => ({}))) as {
        message?: string;
      };
      console.error("Resend error:", response.status, errBody.message || "");
      return NextResponse.json(
        { error: "Failed to send enquiry" },
        { status: 502 },
      );
    }

    if (cleanEmail) {
      const isAr = cleanLocale === "ar";
      const replySubject = isAr
        ? "شكراً لتواصلكم مع شركة محمد مراد الدولية (MMI)"
        : "Thank you for contacting Mohamed Murad International (MMI)";

      const replyText = isAr
        ? [
            `عزيزي ${cleanName}،`,
            "",
            "شكراً لتواصلكم مع شركة محمد مراد الدولية (MMI). لقد استلمنا استفساركم بنجاح وسيقوم فريقنا بمراجعته والتواصل معكم قريباً.",
            "",
            "تفاصيل طلبكم:",
            cleanRequirement,
            "",
            `الهاتف / واتساب: ${siteConfig.contact.phoneDisplay}`,
            `البريد الإلكتروني: ${siteConfig.contact.email}`,
            siteConfig.contact.address.ar,
          ].join("\n")
        : [
            `Dear ${cleanName},`,
            "",
            "Thank you for contacting Mohamed Murad International (MMI). We have received your enquiry and our team will review it and get back to you shortly.",
            "",
            "Your Requirement:",
            cleanRequirement,
            "",
            `Phone / WhatsApp: ${siteConfig.contact.phoneDisplay}`,
            `Email: ${siteConfig.contact.email}`,
            siteConfig.contact.address.en,
          ].join("\n");

      const replyHtml = wrapEmailLayout(
        isAr
          ? `
            <div style="padding: 24px 28px 28px; text-align: right;">
              <p style="margin: 0 0 12px; font-size: 15px; font-weight: 600; color: #0b1f3a;">عزيزي ${escapeHtml(cleanName)}،</p>
              <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.7; color: #334155;">
                شكراً لتواصلكم مع <strong>Mohamed Murad International (MMI)</strong>. لقد استلمنا استفساركم بنجاح، وسيقوم فريقنا بمراجعته والرد عليكم قريباً.
              </p>
              <div style="margin: 18px 0; background-color: #f8f6f1; border-right: 4px solid #b8975a; border-radius: 6px; padding: 14px 18px;">
                <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; color: #7a5f2c;">ملخص طلبكم</p>
                <p style="margin: 0; white-space: pre-wrap; line-height: 1.65; font-size: 14px; color: #0e0e10;">${escapeHtml(cleanRequirement)}</p>
              </div>
              <p style="margin: 18px 0 0; font-size: 13px; line-height: 1.7; color: #475569;">
                للتواصل المباشر:<br />
                الهاتف / واتساب: <span dir="ltr" style="font-weight: 600; color: #0b1f3a;">${escapeHtml(siteConfig.contact.phoneDisplay)}</span><br />
                البريد الإلكتروني: <span dir="ltr" style="font-weight: 600; color: #0b1f3a;">${escapeHtml(siteConfig.contact.email)}</span>
              </p>
            </div>
          `
          : `
            <div style="padding: 24px 28px 28px;">
              <p style="margin: 0 0 12px; font-size: 15px; font-weight: 600; color: #0b1f3a;">Dear ${escapeHtml(cleanName)},</p>
              <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.7; color: #334155;">
                Thank you for contacting <strong>Mohamed Murad International (MMI)</strong>. We have received your enquiry and our team will review it and get back to you shortly.
              </p>
              <div style="margin: 18px 0; background-color: #f8f6f1; border-left: 4px solid #b8975a; border-radius: 6px; padding: 14px 18px;">
                <p style="margin: 0 0 6px; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; color: #7a5f2c;">Your Requirement</p>
                <p style="margin: 0; white-space: pre-wrap; line-height: 1.65; font-size: 14px; color: #0e0e10;">${escapeHtml(cleanRequirement)}</p>
              </div>
              <p style="margin: 18px 0 0; font-size: 13px; line-height: 1.7; color: #475569;">
                Direct Contact:<br />
                Phone / WhatsApp: <span dir="ltr" style="font-weight: 600; color: #0b1f3a;">${escapeHtml(siteConfig.contact.phoneDisplay)}</span><br />
                Email: <span dir="ltr" style="font-weight: 600; color: #0b1f3a;">${escapeHtml(siteConfig.contact.email)}</span>
              </p>
            </div>
          `,
        isAr
          ? "شركة محمد مراد الدولية — روي، مسقط، سلطنة عُمان"
          : "Mohamed Murad International (MMI) · Ruwi, Muscat, Sultanate of Oman",
        isAr ? "rtl" : "ltr",
      );

      const replyController = new AbortController();
      const replyTimer = setTimeout(() => replyController.abort(), 5000);
      try {
        await fetch(RESEND_API_URL, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          signal: replyController.signal,
          body: JSON.stringify({
            from: fromEmail,
            to: [cleanEmail],
            reply_to: siteConfig.contact.email,
            subject: replySubject,
            text: replyText,
            html: replyHtml,
          }),
        });
      } catch {
        // Non-blocking: main enquiry was already delivered
      } finally {
        clearTimeout(replyTimer);
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Email service unavailable" },
      { status: 503 },
    );
  } finally {
    clearTimeout(timer);
  }
}
