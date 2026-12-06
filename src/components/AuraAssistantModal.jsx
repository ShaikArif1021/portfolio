"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, Bot, User, FileText } from "lucide-react";
import { queryResumeRag } from "@/lib/resumeRag";

export default function AuraAssistantModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: "aura",
      text: "Hello! I am AURA, trained on Naikoti Arif's resume. Ask me anything about his technical skills, education, NxtWave MERN training, Article Management System project, certifications, or contact details.",
      sources: ["Resume • Ready"],
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const query = (textToSend ?? inputVal).trim();
    if (!query || isTyping) return;

    const userMsg = { sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = res.ok ? await res.json() : queryResumeRag(query);
      setMessages((prev) => [
        ...prev,
        {
          sender: "aura",
          text: data.answer,
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch {
      const fallback = queryResumeRag(query);
      setMessages((prev) => [
        ...prev,
        {
          sender: "aura",
          text: fallback.answer,
          sources: fallback.sources,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickChips = [
    "Tell me about Arif's background",
    "What are his technical skills?",
    "Show his education & percentages",
    "What certifications does he have?",
    "Tell me about his project",
    "How can I contact him?",
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl h-[580px] rounded-3xl bg-[#0b0d13] border border-white/20 shadow-2xl flex flex-col overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 px-6 border-b border-white/10 flex items-center justify-between bg-[#11141c]">
          <div className="flex items-center gap-3">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#a3e635]/20 border border-[#a3e635]/40 text-[#a3e635]">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-sm text-white">AURA // RESUME RAG</h3>
                <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635]" />
              </div>
              <p className="font-mono text-[10px] text-zinc-400">
                Grounded Q&amp;A from Naikoti Arif&apos;s Resume
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4 font-sans text-xs sm:text-sm">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "aura" && (
                <div className="w-7 h-7 rounded-lg bg-[#a3e635]/15 border border-[#a3e635]/30 text-[#a3e635] flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div className="max-w-[82%] flex flex-col gap-1.5">
                <div
                  className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-[#a3e635] text-black font-medium rounded-tr-xs"
                      : "bg-white/[0.05] border border-white/10 text-zinc-200 rounded-tl-xs"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.sender === "aura" && msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 px-1">
                    {msg.sources.map((src) => (
                      <span
                        key={src}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/10 font-mono text-[9px] text-zinc-400"
                      >
                        <FileText className="w-2.5 h-2.5 text-[#a3e635]" />
                        <span>{src}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-ping" />
              <span>AURA is checking Arif&apos;s resume...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-white/5">
          {quickChips.map((chip) => (
            <button
              key={chip}
              onClick={() => handleSend(chip)}
              className="text-[10px] font-mono whitespace-nowrap px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#a3e635]/40 text-zinc-400 hover:text-white transition-all cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 px-6 border-t border-white/10 bg-[#0d0f15]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything from Arif's resume (skills, MCA, certs, contact)..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 text-white placeholder-zinc-500 font-sans text-xs focus:outline-none focus:border-[#a3e635] transition-colors"
            />
            <button
              type="submit"
              disabled={isTyping}
              className="p-2.5 rounded-xl bg-[#a3e635] text-black hover:bg-[#bef264] disabled:opacity-50 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
