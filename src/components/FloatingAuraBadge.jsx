"use client";

import { Sparkles, MessageSquare } from "lucide-react";

export default function FloatingAuraBadge({ onOpen }) {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={onOpen}
        className="group relative flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#0c0e14]/90 backdrop-blur-xl border border-white/15 hover:border-[#a3e635]/60 shadow-[0_8px_32px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(163,230,53,0.25)] transition-all duration-300 cursor-pointer"
        aria-label="Open AI Assistant"
      >
        {/* Pulsing Green Indicator Ring matching Screenshot 2 */}
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3e635] opacity-80" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#a3e635]" />
        </span>

        {/* Text */}
        <span className="font-mono text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
          Chat with AURA
        </span>

        {/* Notification / Badge counter matching reference */}
        <span className="px-1.5 py-0.5 rounded-full bg-[#a3e635]/20 border border-[#a3e635]/40 text-[#a3e635] font-mono text-[10px] font-bold">
          AI
        </span>
      </button>
    </div>
  );
}
