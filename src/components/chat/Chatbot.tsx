"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import { MessageCircle, Send, Trash2, User, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { Locale, SiteConfig } from "@/types/content";

export interface ChatbotProps {
  site: SiteConfig;
  locale: Locale;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

const BUBBLE_STORAGE_KEY = "mmi_chat_bubble_seen";

const INLINE_TOKEN_REGEX =
  /(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s)]+)/g;

/** Safely renders plain text, turning only http(s) links, [label](url), and **bold** into elements. */
function renderInlineText(text: string) {
  return text.split(INLINE_TOKEN_REGEX).map((part, index) => {
    if (!part) return null;

    if (part.startsWith("[") && part.includes("](")) {
      const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (match) {
        return (
          <a
            key={index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline decoration-gold underline-offset-2 hover:text-gold-dark"
          >
            {match[1]}
          </a>
        );
      }
    }

    if (part.startsWith("http://") || part.startsWith("https://")) {
      const cleaned = part.replace(/[.,;!?]+$/, "");
      const trailing = part.slice(cleaned.length);
      return (
        <Fragment key={index}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-semibold text-navy underline decoration-gold underline-offset-2 hover:text-gold-dark"
          >
            {cleaned}
          </a>
          {trailing}
        </Fragment>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-navy">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

function FormattedReply({ text }: { text: string }) {
  return (
    <div className="space-y-1.5 break-words">
      {text.split("\n").map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;

        const isHeading = /^\*\*[^*]+\*\*$/.test(trimmed);
        const isListItem = /^(\d+\.|-)\s+/.test(trimmed);

        return (
          <div
            key={idx}
            className={cn(
              "leading-relaxed",
              isHeading &&
                "mt-1.5 inline-block rounded-full bg-gold/15 px-3 py-0.5 text-xs font-semibold text-navy",
              isListItem && "border-s-2 border-gold ps-2.5",
            )}
          >
            {renderInlineText(line)}
          </div>
        );
      })}
    </div>
  );
}

function AssistantAvatar({
  src,
  alt,
  size = "md",
  showOnline = true,
}: {
  src: string;
  alt: string;
  size?: "sm" | "md";
  showOnline?: boolean;
}) {
  const boxClass = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const imgClass = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const dotClass = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full border-2 border-gold bg-white shadow-sm",
        boxClass,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={40}
        height={40}
        className={cn("rounded-full bg-white object-contain p-0.5", imgClass)}
      />
      {showOnline ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -end-0.5 -top-0.5 rounded-full border-2 border-navy bg-[#22C55E]",
            dotClass,
          )}
        />
      ) : null}
    </div>
  );
}

/** MMI Assistant chat widget styled after the Alumni chatbot, adapted for a public site. */
export function Chatbot({ site, locale }: ChatbotProps) {
  const t = useTranslations("chat");
  const tCommon = useTranslations("common");

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [showBubble, setShowBubble] = useState(false);
  const [pulseDone, setPulseDone] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  const whatsappUrl = `${site.contact.whatsappHref}?text=${encodeURIComponent(
    tCommon("whatsappGreeting"),
  )}`;

  const loadingLabels = [t("loading1"), t("loading2"), t("loading3")];

  const handleOpenChat = useCallback(() => {
    setShowBubble(false);
    try {
      window.sessionStorage.setItem(BUBBLE_STORAGE_KEY, "1");
    } catch {
      // Ignore sessionStorage errors in restricted environments.
    }
    setOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      launcherRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (open) return;

    try {
      if (window.sessionStorage.getItem(BUBBLE_STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore sessionStorage errors in restricted environments.
    }

    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(BUBBLE_STORAGE_KEY, "1");
      } catch {
        // Ignore sessionStorage errors in restricted environments.
      }
      setShowBubble(true);
      hideTimer = window.setTimeout(() => {
        setShowBubble(false);
      }, 8000);
    }, 3000);

    return () => {
      window.clearTimeout(showTimer);
      if (hideTimer !== undefined) {
        window.clearTimeout(hideTimer);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const focusTimer = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeChat();
      }
    };

    const previousOverflow =
      window.innerWidth < 640 ? document.body.style.overflow : "";
    if (window.innerWidth < 640) {
      document.body.style.overflow = "hidden";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (window.innerWidth < 640) {
        document.body.style.overflow = previousOverflow;
      }
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeChat]);

  useEffect(() => {
    if (open) return;

    let lastScrollY = window.scrollY;
    let stopTimer: number | undefined;

    const handleScroll = () => {
      if (window.innerWidth >= 640) {
        setHiddenOnScroll(false);
        return;
      }

      const currentY = window.scrollY;
      if (currentY > lastScrollY + 4) {
        setHiddenOnScroll(true);
      } else if (currentY < lastScrollY - 4) {
        setHiddenOnScroll(false);
      }
      lastScrollY = currentY;

      if (stopTimer !== undefined) {
        window.clearTimeout(stopTimer);
      }
      stopTimer = window.setTimeout(() => {
        setHiddenOnScroll(false);
      }, 450);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (stopTimer !== undefined) {
        window.clearTimeout(stopTimer);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!loading) return;
    const interval = window.setInterval(() => {
      setLoadingIdx((prev) => (prev + 1) % 3);
    }, 1800);
    return () => window.clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    if (!open) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "0px";
    textareaRef.current.style.height = `${Math.min(
      textareaRef.current.scrollHeight,
      110,
    )}px`;
  }, [input]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim().slice(0, 500);
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: nextId("user"),
      role: "user",
      content: trimmed,
    };

    const historyPayload = messages
      .filter((m) => !m.isError)
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoadingIdx(0);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
          locale,
        }),
      });

      if (!response.ok) {
        const errorText =
          response.status === 429 ? t("rateLimitMessage") : t("errorMessage");
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("err"),
            role: "assistant",
            content: errorText,
            isError: true,
          },
        ]);
        return;
      }

      const data = (await response.json()) as { reply?: string };
      if (!data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("err"),
            role: "assistant",
            content: t("errorMessage"),
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextId("bot"),
          role: "assistant",
          content: data.reply as string,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("err"),
          role: "assistant",
          content: t("errorMessage"),
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event: ReactKeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  function handleClear() {
    setMessages([]);
    setInput("");
    textareaRef.current?.focus();
  }

  const quickActions = [
    { label: t("quickProducts"), prompt: t("quickProductsPrompt") },
    { label: t("quickServices"), prompt: t("quickServicesPrompt") },
    { label: t("quickAddress"), prompt: t("quickAddressPrompt") },
    { label: t("quickQuote"), prompt: t("quickQuotePrompt") },
  ];

  return (
    <>
      {!open ? (
        <div
          className={cn(
            "fixed bottom-3 end-3 z-40 transition-all duration-200 sm:pointer-events-auto sm:bottom-6 sm:end-6 sm:translate-y-0 sm:opacity-100",
            hiddenOnScroll && "pointer-events-none translate-y-4 opacity-0",
          )}
        >
          <div className="relative">
            {!pulseDone ? (
              <span
                aria-hidden="true"
                onAnimationEnd={() => setPulseDone(true)}
                className="animate-chat-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-gold"
              />
            ) : null}

            <button
              ref={launcherRef}
              type="button"
              onClick={handleOpenChat}
              aria-label={t("openButton")}
              className="peer relative flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-navy text-gold shadow-[0_16px_40px_rgba(11,31,58,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 sm:h-16 sm:w-16"
            >
              <Image
                src={site.logo.src}
                alt={site.logo.alt}
                width={44}
                height={44}
                className="animate-chat-bounce h-8 w-8 rounded-full border-2 border-gold bg-white object-contain p-0.5 shadow-sm sm:h-11 sm:w-11 sm:p-1"
              />
              <span
                aria-hidden="true"
                className="absolute end-0 top-0 h-3 w-3 rounded-full border-2 border-navy bg-[#22C55E] sm:end-0.5 sm:top-0.5 sm:h-3.5 sm:w-3.5"
              />
            </button>

            {showBubble ? (
              <div className="absolute end-full top-1/2 me-3 -translate-y-1/2">
                <div className="animate-fade-up flex max-w-[calc(100vw-5.5rem)] items-center gap-1.5 rounded-2xl border border-navy/15 bg-white py-2 ps-3 pe-2 text-start shadow-[0_16px_40px_rgba(15,23,42,0.16)] sm:max-w-xs">
                  <button
                    type="button"
                    onClick={handleOpenChat}
                    className="text-start text-xs font-medium leading-snug text-navy hover:text-gold-dark focus-visible:outline-none focus-visible:underline sm:whitespace-nowrap sm:text-sm"
                  >
                    {t("bubbleGreeting")}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setShowBubble(false);
                    }}
                    aria-label={t("dismissBubble")}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-navy/5 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="pointer-events-none absolute end-full top-1/2 me-3 hidden -translate-y-1/2 translate-x-2 opacity-0 transition-all duration-200 peer-hover:translate-x-0 peer-hover:opacity-100 peer-focus-visible:translate-x-0 peer-focus-visible:opacity-100 sm:block rtl:-translate-x-2 rtl:peer-hover:translate-x-0 rtl:peer-focus-visible:translate-x-0">
                <div className="rounded-xl border border-navy/10 bg-white px-3.5 py-2 text-start shadow-[0_16px_40px_rgba(15,23,42,0.16)]">
                  <p className="whitespace-nowrap text-sm font-semibold text-navy">
                    {t("askLabel")}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {open ? (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={t("title")}
          className="fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-hidden bg-[#F7F9FC] sm:inset-auto sm:bottom-6 sm:end-6 sm:h-[580px] sm:max-h-[85vh] sm:w-[390px] sm:rounded-[20px] sm:border sm:border-navy/15 sm:shadow-[0_24px_80px_rgba(15,23,42,0.28)]"
        >
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-navy p-4 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <AssistantAvatar src={site.logo.src} alt={site.logo.alt} size="md" />
              <div className="min-w-0 text-start">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-serif text-base font-semibold tracking-tight text-white">
                    {t("title")}
                  </h2>
                  <span className="rounded-full bg-[#22C55E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#86efac]">
                    {t("online")}
                  </span>
                </div>
                <p className="truncate text-xs text-white/75 rtl:text-sm">
                  {t("subtitle")}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {messages.length > 0 ? (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={t("clearButton")}
                  title={t("clearButton")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-8 sm:w-8"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}

              <button
                type="button"
                onClick={closeChat}
                aria-label={t("closeButton")}
                title={t("closeButton")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-8 sm:w-8"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-start text-[13px]"
            aria-live="polite"
          >
            <div className="flex justify-start gap-2.5">
              <AssistantAvatar
                src={site.logo.src}
                alt={site.logo.alt}
                size="sm"
                showOnline
              />
              <div className="max-w-[82%] rounded-[20px] rounded-ts-sm border border-navy/10 bg-white px-4 py-3 text-ink shadow-xs">
                <p className="leading-relaxed">{t("welcome")}</p>
              </div>
            </div>

            {messages.length === 0 ? (
              <div className="flex flex-wrap gap-2 ps-11">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    onClick={() => void sendMessage(action.prompt)}
                    className="min-h-[36px] rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-xs font-medium text-navy shadow-xs transition-colors hover:border-gold hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rtl:text-sm"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2.5",
                  msg.role === "user" ? "justify-end" : "justify-start",
                )}
              >
                {msg.role === "assistant" ? (
                  <AssistantAvatar
                    src={site.logo.src}
                    alt={site.logo.alt}
                    size="sm"
                    showOnline
                  />
                ) : null}

                <div
                  className={cn(
                    "max-w-[80%] rounded-[20px] px-4 py-2.5 shadow-xs",
                    msg.role === "user"
                      ? "rounded-te-sm bg-navy text-white"
                      : "rounded-ts-sm border border-navy/10 bg-white text-ink",
                  )}
                >
                  {msg.role === "user" ? (
                    <p className="whitespace-pre-wrap break-words leading-relaxed">
                      {msg.content}
                    </p>
                  ) : (
                    <>
                      <FormattedReply text={msg.content} />
                      {msg.isError ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold text-navy underline decoration-gold underline-offset-2 hover:text-gold-dark"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{site.contact.phoneDisplay}</span>
                        </a>
                      ) : null}
                    </>
                  )}
                </div>

                {msg.role === "user" ? (
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </div>
                ) : null}
              </div>
            ))}

            {loading ? (
              <div className="flex justify-start gap-2.5">
                <AssistantAvatar
                  src={site.logo.src}
                  alt={site.logo.alt}
                  size="sm"
                  showOnline
                />
                <div className="rounded-[18px] rounded-ts-sm border border-navy/10 bg-white px-4 py-3 shadow-xs">
                  <div className="mb-2 h-2 w-32 animate-pulse rounded-full bg-navy/10" />
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs text-ink/65">
                      {loadingLabels[loadingIdx]}
                    </span>
                    <div className="flex gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          <footer className="shrink-0 border-t border-navy/10 bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="relative rounded-[18px] border border-navy/15 bg-[#F7F9FC] p-1.5 focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/30">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={500}
                placeholder={t("inputPlaceholder")}
                aria-label={t("inputPlaceholder")}
                disabled={loading}
                className="min-h-[40px] w-full resize-none border-0 bg-transparent py-2 pe-12 ps-3 text-base text-ink placeholder:text-ink/45 focus:outline-none disabled:opacity-60 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => void sendMessage(input)}
                disabled={loading || !input.trim()}
                aria-label={t("sendButton")}
                className="absolute bottom-2 end-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-gold shadow-md transition-opacity hover:bg-navy-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-45"
              >
                <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
          </footer>
        </section>
      ) : null}
    </>
  );
}
