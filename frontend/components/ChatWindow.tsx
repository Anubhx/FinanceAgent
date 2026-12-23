"use client";

import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useAuth } from "@clerk/nextjs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWindow() {
  const { userId, getToken } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Upload a bank statement first, then ask me about your spending, unusual charges or a savings plan.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // A question typed on the home page arrives here; it is filled in, never sent.
  useEffect(() => {
    const question = new URLSearchParams(window.location.search).get("q");
    if (question) setInput(question.slice(0, 200));
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !userId) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat`,
        { message: userMessage },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      setMessages((prev) => [...prev, { role: "assistant", content: response.data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again later." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestions = [
    "What's my spending summary?",
    "Detect any anomalies in my last statement.",
    "Can you suggest a savings plan for me?",
  ];

  return (
    <div className="mt-6 flex flex-col h-[68vh] min-h-96 bg-sheet border border-rule rounded-2xl overflow-hidden">
      <div ref={scrollRef} role="log" aria-label="Conversation" className="flex-1 overflow-y-auto p-5 space-y-5">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? "flex justify-end" : ""}>
            <div className={msg.role === "user" ? "max-w-[85%] rounded-xl bg-accent-soft px-4 py-2.5" : "max-w-prose"}>
              <p className="font-mono text-xs text-muted mb-1">{msg.role === "user" ? "you" : "kuber"}</p>
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && <p role="status" className="text-sm text-muted">Kuber is writing a reply...</p>}
      </div>

      <div className="border-t border-rule p-3 sm:p-4">
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setInput(q)}
                className="min-h-7 px-3 py-1 rounded-md border border-rule bg-paper text-xs text-muted hover:bg-accent-soft hover:text-ink cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <input
            type="text"
            aria-label="Your question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isLoading && handleSend()}
            placeholder="Ask about your finances"
            className="flex-1 min-w-0 h-11 rounded-md border border-rule bg-paper px-3 text-ink placeholder:text-muted"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="h-11 px-5 rounded-md bg-accent text-[#090b07] font-bold hover:bg-accent-hover disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
