"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Send,
  MapPin,
  Clock,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FOOTER_DARK_THEMES = [
  {
    id: "obsidian",
    label: "OBSIDIAN",
    className: "footer-theme-obsidian",
    swatch: "#1b202c",
    dotColor: "#a3e635",
    spotlight: "rgba(255, 255, 255, 0.05)",
    auraClass: "from-zinc-400/10 via-white/5 to-zinc-400/10",
  },
  {
    id: "emerald",
    label: "EMERALD",
    className: "footer-theme-emerald",
    swatch: "#163522",
    dotColor: "#a3e635",
    spotlight: "rgba(163, 230, 53, 0.07)",
    auraClass: "from-[#a3e635]/10 via-emerald-900/15 to-[#a3e635]/10",
  },
  {
    id: "titanium",
    label: "TITANIUM",
    className: "footer-theme-titanium",
    swatch: "#373e4f",
    dotColor: "#cbd5e1",
    spotlight: "rgba(226, 232, 240, 0.06)",
    auraClass: "from-slate-300/10 via-slate-500/10 to-slate-300/10",
  },
  {
    id: "noir",
    label: "NOIR",
    className: "footer-theme-noir",
    swatch: "#241d3c",
    dotColor: "#a78bfa",
    spotlight: "rgba(167, 139, 250, 0.07)",
    auraClass: "from-violet-500/10 via-purple-900/15 to-violet-500/10",
  },
];

export default function ContactSection({ onOpenAura }) {
  const sectionRef = useRef(null);
  const bigTextRef = useRef(null);
  const spotlightRef = useRef(null);
  const [copiedField, setCopiedField] = useState(null);
  const [footerThemeId, setFooterThemeId] = useState("obsidian");
  const activeFooterTheme =
    FOOTER_DARK_THEMES.find((t) => t.id === footerThemeId) || FOOTER_DARK_THEMES[0];
  const [timeStr, setTimeStr] = useState("");
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  // Update Hyderabad, India local time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTimeStr(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".footer-letter");
      if (letters.length === 0) return;

      gsap.from(letters, {
        y: 65,
        rotateX: -30,
        scale: 0.92,
        opacity: 0.25,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: bigTextRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleWordmarkMouseMove = (e) => {
    if (!bigTextRef.current || !spotlightRef.current) return;
    const rect = bigTextRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, ${activeFooterTheme.spotlight}, transparent 72%)`;
  };

  const handleWordmarkMouseLeave = () => {
    if (!spotlightRef.current) return;
    spotlightRef.current.style.background = "transparent";
  };

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;

    setSubmitted(true);
    // Trigger celebratory confetti blast
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#a3e635", "#ffffff", "#38bdf8"],
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full pt-28 pb-12 bg-[#050505] overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background ambient glow behind gigantic typography */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[900px] h-[350px] lime-radial-glow pointer-events-none opacity-25" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
                // 05. REACH OUT
              </span>
              <div className="h-px bg-white/10 w-24" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Let&apos;s Connect.
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#a3e635]" />
              <span>HYD {timeStr || "18:50 IST"}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-[#a3e635]" />
              <span>HYDERABAD, IN</span>
            </div>
          </div>
        </div>

        {/* Content Grid: Left Contact Direct, Right Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight">
                Have a project or open role in mind?
              </h3>
              <p className="text-zinc-400 font-sans text-base leading-relaxed">
                Whether you need a full-stack MERN application, creative frontend development, or want to discuss modern web technologies, my inbox is open.
              </p>

              {/* 1-Click Email Copy Card */}
              <div className="p-5 rounded-2xl glass-card flex items-center justify-between gap-4 border border-white/10 group hover:border-[#a3e635]/40 transition-all">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-3 rounded-xl bg-white/[0.04] text-[#a3e635] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      DIRECT EMAIL
                    </p>
                    <a
                      href="mailto:shaikarif21178@gmail.com"
                      className="font-mono text-sm sm:text-base text-white hover:text-[#a3e635] transition-colors truncate font-medium block"
                    >
                      shaikarif21178@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy("shaikarif21178@gmail.com", "email")}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-[#a3e635] text-white hover:text-black font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* 1-Click Mobile Copy Card */}
              <div className="p-5 rounded-2xl glass-card flex items-center justify-between gap-4 border border-white/10 group hover:border-[#a3e635]/40 transition-all">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-3 rounded-xl bg-white/[0.04] text-[#a3e635] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      MOBILE NUMBER
                    </p>
                    <a
                      href="tel:8688562916"
                      className="font-mono text-sm sm:text-base text-white hover:text-[#a3e635] transition-colors truncate font-medium block"
                    >
                      8688562916
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy("8688562916", "phone")}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-[#a3e635] text-white hover:text-black font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Channel Links */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/[0.08]">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl glass-card hover:border-white/30 text-white font-mono text-xs tracking-wider transition-all group"
              >
                <GithubIcon className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                <span>GITHUB</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-[#a3e635] transition-colors" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl glass-card hover:border-white/30 text-white font-mono text-xs tracking-wider transition-all group"
              >
                <LinkedinIcon className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-[#a3e635] transition-colors" />
              </a>

              <button
                onClick={onOpenAura}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-[#a3e635]/30 bg-[#a3e635]/10 text-[#a3e635] font-mono text-xs tracking-wider hover:bg-[#a3e635]/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>MEET AURA // AI</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Quick Message Terminal Form */}
          <div className="lg:col-span-6">
            <div className="p-6 md:p-8 rounded-3xl glass-card border border-white/10 relative">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-zinc-400">
                    dispatch_message.sh
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#a3e635]">ONLINE</span>
              </div>

              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-3 animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-[#a3e635]/20 border border-[#a3e635] flex items-center justify-center text-[#a3e635]">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white">
                    Transmission Sent!
                  </h4>
                  <p className="text-zinc-400 font-sans text-sm max-w-xs">
                    Thank you for reaching out. I will get back to you shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block font-mono text-xs text-zinc-400 mb-1.5 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Turner"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#a3e635] font-sans text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-zinc-400 mb-1.5 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#a3e635] font-sans text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs text-zinc-400 mb-1.5 uppercase tracking-wider">
                      Project Details / Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your project, timeline, or open opportunity..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-[#a3e635] font-sans text-sm transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full py-3.5 rounded-xl bg-[#a3e635] hover:bg-[#bef264] text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_25px_rgba(163,230,53,0.3)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>TRANSMIT MESSAGE</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Cinematic Enormous Outro Typography */}
        <div
          ref={bigTextRef}
          onMouseMove={handleWordmarkMouseMove}
          onMouseLeave={handleWordmarkMouseLeave}
          className="relative w-full pt-14 pb-10 flex flex-col items-center justify-center overflow-hidden select-none border-t border-white/[0.08] group"
        >
          {/* Interactive Cursor Spotlight Behind Name */}
          <div
            ref={spotlightRef}
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          />
          {/* Subtle Dark-Theme Ambient Vignette */}
          <div
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72%] h-[58%] rounded-full bg-gradient-to-r ${activeFooterTheme.auraClass} blur-3xl opacity-80 group-hover:opacity-100 transition-all duration-700`}
          />

          {/* Compact Dark Theme Selector */}
          <div className="relative z-20 mb-4 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#0b0d12]/80 border border-white/10 backdrop-blur-md">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest px-1.5">
              THEME
            </span>
            {FOOTER_DARK_THEMES.map((theme) => {
              const isSelected = theme.id === activeFooterTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setFooterThemeId(theme.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[9px] tracking-wider transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white/10 text-white border border-white/20"
                      : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full border border-white/25"
                    style={{ backgroundColor: theme.swatch }}
                  />
                  <span>{theme.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 text-center" style={{ perspective: "900px" }}>
            <h2 className="font-display font-black text-[18vw] sm:text-[19vw] lg:text-[20vw] leading-none tracking-tighter uppercase flex items-baseline justify-center">
              {["A", "R", "I", "F"].map((letter) => (
                <span
                  key={letter}
                  className={`footer-letter inline-block ${activeFooterTheme.className} transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-default`}
                >
                  {letter}
                </span>
              ))}
              <span
                className="footer-letter footer-dot-glow transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-default"
                style={{
                  color: activeFooterTheme.dotColor,
                  WebkitTextFillColor: activeFooterTheme.dotColor,
                }}
              >
                .
              </span>
            </h2>
          </div>
        </div>

        {/* Minimal Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
          <p>© 2026 SHAIK ARIF. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <a href="#hero" className="hover:text-white transition-colors">
              BACK TO TOP ↑
            </a>
            <span>•</span>
            <span className="text-[#a3e635]">DESIGNED & CODED WITH PASSION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
