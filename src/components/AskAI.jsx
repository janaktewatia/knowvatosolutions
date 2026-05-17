import React, { useState } from "react";
import { motion } from "framer-motion";
import askIcon from "../assets/ask_ai.png";

const defaultMessages = [
  {
    role: "assistant",
    text: "Ask me about Knowvato services, integrations, WhatsApp automation, KRA/help desk, or demos.",
  },
];

const getAiReply = (query) => {
  const lower = query.toLowerCase();
  if (lower.includes("whatsapp")) {
    return "Knowvato combines WhatsApp campaign automation, lead capture, and CRM tracking into one growth suite with integrated customer care.";
  }
  if (
    lower.includes("kra") ||
    lower.includes("help desk") ||
    lower.includes("helpdesk")
  ) {
    return "Our solution bundles KRA performance tracking with WhatsApp help desk support, so teams can manage goals and customer queries in the same workflow.";
  }
  if (lower.includes("integration")) {
    return "We support WhatsApp integration, API integration, payment gateway integration, and smart card device integration to connect your systems end-to-end.";
  }
  if (lower.includes("demo") || lower.includes("book")) {
    return "You can book a demo from any service page or the top menu. We’ll walk you through the solution and recommend the right integration path.";
  }
  return "Knowvato delivers premium operational services with WhatsApp automation, CRM, KRA/help desk, smart attendance, visitor management, and integration support.";
};

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState(defaultMessages);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    const userMessage = { role: "user", text: trimmed };
    const assistantMessage = { role: "assistant", text: getAiReply(trimmed) };
    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setQuery("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-5 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[0_20px_50px_rgba(252, 248, 227, 1)] text-[var(--bg)] shadow-[0_20px_50px_rgba(180,83,9,0.24)] transition-transform duration-300 transform hover:-translate-y-0.5"
        aria-label="Open Ask AI widget"
      >
        <img src={askIcon} alt="Ask AI" className="w-7 h-7" />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/30 px-4 pb-24 pt-8 sm:px-6"
        >
          <div className="w-full max-w-md rounded-[32px] border border-[var(--secondary)] bg-[var(--bg)] shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
            <div
              className="flex items-center justify-between border-b px-5 py-4"
              style={{ borderColor: "rgba(28,25,23,0.12)" }}
            >
              <div>
                <p
                  className="text-sm uppercase tracking-[0.3em]"
                  style={{ color: "var(--secondary)" }}
                >
                  Ask AI
                </p>
                <h2
                  className="text-xl font-semibold"
                  style={{ color: "var(--text)" }}
                >
                  Quick answers on Knowvato
                </h2>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-[var(--text)] text-2xl leading-none"
                aria-label="Close Ask AI widget"
              >
                ×
              </button>
            </div>
            <div className="max-h-[420px] overflow-y-auto px-5 py-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`rounded-3xl p-4 ${
                    message.role === "assistant"
                      ? "bg-[var(--card)] self-start"
                      : "bg-[var(--primary)] text-[var(--bg)] self-end"
                  }`}
                  style={{ maxWidth: "90%" }}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              ))}
            </div>
            <form
              onSubmit={handleSubmit}
              className="border-t px-5 py-4"
              style={{ borderColor: "rgba(28,25,23,0.12)" }}
            >
              <label className="sr-only" htmlFor="ask-input">
                Ask a question
              </label>
              <div className="flex gap-3">
                <input
                  id="ask-input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="flex-1 rounded-full border px-4 py-3 text-sm text-[var(--text)] outline-none"
                  style={{
                    borderColor: "rgba(28,25,23,0.12)",
                    backgroundColor: "var(--bg)",
                  }}
                  placeholder="Ask about services, integrations or demos"
                />
                <button
                  type="submit"
                  className="rounded-full px-4 py-3 text-sm font-semibold text-[var(--bg)] transition active:scale-75 duration-150"
                >
                  <img
                    src={require("../assets/send.png")}
                    alt="Send"
                    className="w-5 h-5"
                  />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      )}
    </>
  );
}
