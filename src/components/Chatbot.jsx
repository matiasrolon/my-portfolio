import { useEffect, useId, useRef, useState } from "react";

const CHAT_API_URL = "https://rag-portfolio-api-522682665128.us-central1.run.app/chat";
const STORAGE_KEY = "portfolio_rag_chat_v1";
const MAX_HISTORY_MESSAGES = 5;
const MAX_QUESTION_CHARS = 1000;

function loadStoredChat() {
  if (typeof window === "undefined") return { messages: [], quota: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { messages: [], quota: null };
    const parsed = JSON.parse(raw);
    const messages = Array.isArray(parsed?.messages)
      ? parsed.messages.filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "assistant") &&
            typeof m.content === "string" &&
            m.content.trim().length > 0
        )
      : [];
    const quota =
      parsed?.quota && typeof parsed.quota.requests_used === "number"
        ? parsed.quota
        : null;
    return { messages, quota };
  } catch {
    return { messages: [], quota: null };
  }
}

function saveStoredChat(messages, quota) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ messages, quota })
    );
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function renderInlineBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function MessageText({ text }) {
  const lines = text.split("\n");
  const blocks = [];
  let listItems = [];

  const flushList = (keyBase) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul className="chatbot__msg-list" key={`list-${keyBase}`}>
          {listItems.map((item, i) => (
            <li key={i}>{renderInlineBold(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList(idx);
      if (trimmed.length > 0) {
        blocks.push(
          <p className="chatbot__msg-p" key={`p-${idx}`}>
            {renderInlineBold(trimmed)}
          </p>
        );
      }
    }
  });

  flushList("end");
  return <>{blocks}</>;
}

function formatRetryTime(seconds, lang) {
  if (!seconds || seconds <= 0) return "";
  const hours = Math.ceil(seconds / 3600);
  if (hours >= 1) {
    return lang === "es"
      ? `${hours} h`
      : `${hours}h`;
  }
  const mins = Math.max(1, Math.ceil(seconds / 60));
  return `${mins} min`;
}

export default function Chatbot({ t, lang }) {
  const copy = t.chatbot;
  const dialogId = useId();
  const titleId = useId();
  const inputId = useId();

  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const abortRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => loadStoredChat().messages);
  const [quota, setQuota] = useState(() => loadStoredChat().quota);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync open state with native non-modal <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.show();
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Allow closing with Escape key when open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Persist messages & quota to localStorage
  useEffect(() => {
    saveStoredChat(messages, quota);
  }, [messages, quota]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, error, isOpen]);

  // Abort any in-flight request on unmount
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const sendQuestion = async (rawText) => {
    const question = rawText.trim();
    if (!question || isLoading) return;

    // Build history from the last 5 successful conversation messages before appending the new question
    const historyPayload = messages
      .filter((m) => !m.failed)
      .slice(-MAX_HISTORY_MESSAGES)
      .map(({ role, content }) => ({
        role,
        content: content.slice(0, 2000),
      }));

    const userMsgId = `u-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      role: "user",
      content: question,
      createdAt: new Date().toISOString(),
    };

    const markLastUserFailed = () => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsgId ? { ...m, failed: true } : m))
      );
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setError(null);
    setIsLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          history: historyPayload,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        markLastUserFailed();
        if (response.status === 429) {
          const retry = formatRetryTime(data?.detail?.retry_after_seconds, lang);
          if (data?.detail && typeof data.detail.requests_used === "number") {
            setQuota((prev) => ({
              requests_used: data.detail.requests_used,
              requests_limit: data.detail.requests_limit,
              tokens_used: data.detail.tokens_used,
              tokens_limit: data.detail.tokens_limit,
              window_hours: prev?.window_hours ?? 24,
            }));
          }
          setError(
            retry
              ? copy.rateLimitErrorWithTime.replace("{time}", retry)
              : copy.rateLimitError
          );
          return;
        }
        setError(copy.genericError);
        return;
      }

      if (data?.quota) {
        setQuota(data.quota);
      }

      const answerText =
        typeof data?.answer === "string" && data.answer.trim()
          ? data.answer.trim()
          : copy.genericError;

      const assistantMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: answerText,
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      if (err?.name === "AbortError") return;
      markLastUserFailed();
      setError(copy.networkError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  // IME-safe Enter-to-submit (Shift+Enter inserts newline)
  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (e.nativeEvent.isComposing || e.keyCode === 229) {
        return;
      }
      formRef.current?.requestSubmit();
    }
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setIsLoading(false);
    setMessages([]);
    setError(null);
  };

  return (
    <div className="chatbot">
      <dialog
        ref={dialogRef}
        id={dialogId}
        className="chatbot__panel"
        aria-labelledby={titleId}
      >
        <header className="chatbot__header">
          <div className="chatbot__header-info">
            <span className="chatbot__status-dot" aria-hidden="true" />
            <div>
              <h2 id={titleId} className="chatbot__title">
                {copy.title}
              </h2>
              <p className="chatbot__subtitle">{copy.subtitle}</p>
            </div>
          </div>

          <div className="chatbot__header-actions">
            {messages.length > 0 && (
              <button
                type="button"
                className="chatbot__icon-btn"
                onClick={handleClear}
                aria-label={copy.clearLabel}
                title={copy.clearLabel}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="chatbot__icon-btn"
              onClick={() => setIsOpen(false)}
              aria-label={copy.closeLabel}
              title={copy.closeLabel}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <div
          className="chatbot__messages"
          role="log"
          aria-live="polite"
          aria-relevant="additions text"
        >
          <div className="chatbot__msg chatbot__msg--assistant">
            <MessageText text={copy.greeting} />
          </div>

          {messages.length === 0 && (
            <div className="chatbot__suggestions" aria-label={copy.suggestionsLabel}>
              {copy.suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion}
                  className="chatbot__suggestion-chip"
                  onClick={() => sendQuestion(suggestion)}
                  disabled={isLoading}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chatbot__msg chatbot__msg--${msg.role}`}
            >
              <MessageText text={msg.content} />
            </div>
          ))}

          {isLoading && (
            <div
              className="chatbot__msg chatbot__msg--assistant chatbot__msg--typing"
              aria-label={copy.thinkingLabel}
            >
              <span className="chatbot__typing-dot" />
              <span className="chatbot__typing-dot" />
              <span className="chatbot__typing-dot" />
            </div>
          )}

          {error && (
            <div className="chatbot__error" role="alert">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form ref={formRef} className="chatbot__form" onSubmit={handleSubmit}>
          <label htmlFor={inputId} className="sr-only">
            {copy.inputLabel}
          </label>
          <textarea
            ref={inputRef}
            id={inputId}
            className="chatbot__input"
            rows={1}
            maxLength={MAX_QUESTION_CHARS}
            placeholder={copy.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="chatbot__send-btn"
            disabled={isLoading || !input.trim()}
            aria-label={copy.sendLabel}
            title={copy.sendLabel}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>

        <footer className="chatbot__footer">
          <span>{copy.poweredBy}</span>
          {quota && (
            <span className="chatbot__quota">
              {copy.quotaLabel
                .replace("{used}", String(quota.requests_used))
                .replace("{limit}", String(quota.requests_limit))}
            </span>
          )}
        </footer>
      </dialog>

      <button
        type="button"
        className={`chatbot__fab ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-label={isOpen ? copy.closeLabel : copy.openLabel}
      >
        {isOpen ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M12 8v4" />
              <path d="M10 10h4" />
            </svg>
            <span className="chatbot__fab-label">{copy.fabLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}
