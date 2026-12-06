"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";

export default function Navbar({ onOpenAura }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["hero", "about", "skills", "experience", "certificates", "contact"];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "HOME", href: "#hero" },
    { label: "ABOUT", href: "#about" },
    { label: "SKILLS", href: "#skills" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "CERTIFICATES", href: "#certificates" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.08] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-display font-extrabold text-xl md:text-2xl tracking-tighter text-white hover:text-white transition-colors"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3e635] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#a3e635]"></span>
            </span>
            <span>ARIF<span className="text-[#a3e635]">.</span></span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-[11px] font-mono tracking-widest text-zinc-400">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative px-3 py-1.5 transition-colors duration-200 uppercase ${
                    isActive ? "text-[#a3e635]" : "hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#a3e635] rounded-full transition-all" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action / AURA Assistant Trigger */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenAura}
              className="flex items-center gap-2 text-[11px] font-mono tracking-wider px-3.5 py-1.5 rounded-full border border-white/10 hover:border-[#a3e635]/40 bg-white/[0.03] hover:bg-[#a3e635]/10 text-zinc-300 hover:text-white transition-all group"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#a3e635] group-hover:rotate-12 transition-transform" />
              <span>ASK AURA</span>
            </button>
            <a
              href="#contact"
              className="flex items-center gap-1 text-[11px] font-mono tracking-wider px-4 py-1.5 rounded-full bg-white text-black font-semibold hover:bg-[#a3e635] hover:text-black transition-all"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-300 hover:text-white p-2 rounded-lg bg-white/[0.04] border border-white/10"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl md:hidden transition-all duration-300 flex flex-col justify-center px-8 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-6 text-xl font-display font-bold tracking-tight">
          {navItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-zinc-300 hover:text-[#a3e635] border-b border-white/10 pb-3 transition-colors"
            >
              <span>{item.label}</span>
              <span className="text-xs font-mono text-zinc-500">0{idx + 1}</span>
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenAura) onOpenAura();
              }}
              className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[#a3e635]/30 bg-[#a3e635]/10 text-[#a3e635] font-mono text-sm tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>CHAT WITH AURA (AI)</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-black font-mono text-sm font-bold tracking-wider"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
