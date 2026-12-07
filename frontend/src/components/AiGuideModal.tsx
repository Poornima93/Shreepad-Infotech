"use client";

import { Bot, Send, Sparkles, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type ChatMessage = { role: "assistant" | "user"; content: string };

type AiGuideModalProps = {
  open: boolean;
  initialPrompt?: string;
  onClose: () => void;
};

const starterPrompts = [
  "How should we start a practical AI automation pilot?",
  "Modernize a legacy system to cloud with zero downtime",
  "Security posture review for our web platform",
];

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Welcome to the Shreepad AI Solution Guide. Share a business challenge, platform goal, or modernization question and I’ll outline a practical starting path.",
  },
];

function localFallbackReply(message: string): string {
  const text = message.toLowerCase();
  if (/(ai|automation|llm|data|analytics)/.test(text)) {
    return "Start by identifying one repetitive, insight-heavy workflow and auditing data readiness and access permissions. A 4-week discovery and proof-of-concept with human-in-the-loop checkpoints lets you validate ROI safely before scaling.";
  }
  if (/(cloud|migrate|devops|infrastructure|legacy)/.test(text)) {
    return "Begin with an architecture and workload dependency review, then adopt a phased strangler-pattern migration backed by Infrastructure as Code and automated CI/CD to minimize cutover risk.";
  }
  if (/(security|cyber|zero.?trust|compliance|risk)/.test(text)) {
    return "A Zero-Trust security posture review covering identity, APIs, cloud posture, and SDLC scanning gives your team a clear, prioritized remediation roadmap without slowing delivery.";
  }
  return "A structured discovery sprint can align your target user workflows, integration architecture, and delivery milestones into a clear roadmap across Digital Engineering, AI, Cloud, or Cybersecurity.";
}

export default function AiGuideModal({ open, initialPrompt = "", onClose }: AiGuideModalProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  async function submitQuestion(questionText: string) {
    const question = questionText.trim();
    if (!question || loading) return;

    setMessages((current) => [...current, { role: "user", content: question }]);
    setPrompt("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      const response = await fetch(`${apiUrl}/api/consultation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question }),
      });
      if (!response.ok) throw new Error("API unavailable");
      const data = (await response.json()) as { reply: string };
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: localFallbackReply(question) },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitQuestion(prompt);
  }

  if (!open) return null;

  return (
    <div
      className="chat-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Shreepad AI solution guide"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="chat-panel">
        <div className="chat-header">
          <div className="chat-avatar">
            <Bot size={20} />
          </div>
          <div>
            <strong>Shreepad AI Solution Guide</strong>
            <span>
              <span className="caption-pulse" /> ARCHITECTURE &amp; DISCOVERY STARTER
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close AI guide">
            <X size={20} />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`chat-message ${message.role}`}>
              {message.content}
            </div>
          ))}
          {loading && (
            <div className="chat-message assistant typing">
              Evaluating architecture options<span> ···</span>
            </div>
          )}
        </div>

        <div className="chat-starters">
          {starterPrompts.map((item) => (
            <button
              key={item}
              type="button"
              className="chat-starter-chip"
              onClick={() => void submitQuestion(item)}
              disabled={loading}
            >
              <Sparkles size={12} />
              <span>{item}</span>
            </button>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <input
            aria-label="Your project idea"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Describe your initiative or technology challenge..."
          />
          <button type="submit" aria-label="Send message" disabled={loading || !prompt.trim()}>
            <Send size={17} />
          </button>
        </form>
        <span className="chat-disclaimer">
          Initial architecture suggestions only. Contact our team for a formal engagement assessment.
        </span>
      </div>
    </div>
  );
}
