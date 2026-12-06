"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Cpu, Layers } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CinematicIntro() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const badgesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 70, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        badgesRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-hidden border-y border-white/[0.04]"
    >
      {/* Subtle radial lime light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] lime-radial-glow pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center text-center">
        {/* Section Marker */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635]" />
          <span className="text-[11px] font-mono tracking-widest text-[#a3e635] uppercase font-medium">
            VISION & PHILOSOPHY
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635]" />
        </div>

        {/* Cinematic Headline */}
        <div ref={headlineRef} className="max-w-5xl mx-auto">
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] uppercase text-silver-gradient">
            IMAGINE. BUILD. CREATE.
          </h2>
          <p className="mt-8 text-base md:text-xl text-zinc-400 font-sans max-w-2xl mx-auto font-normal leading-relaxed">
            Bridging conceptual imagination with robust engineering. Crafting responsive, high-performance web experiences with modern architecture and deliberate design aesthetics.
          </p>
        </div>

        {/* Feature Badges */}
        <div
          ref={badgesRef}
          className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 w-full max-w-3xl"
        >
          <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-3.5 text-left">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#a3e635]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-white">Full-Stack MERN</p>
              <p className="text-xs text-zinc-400 font-mono">Modern Architectures</p>
            </div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-3.5 text-left">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#a3e635]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-white">Motion & GSAP</p>
              <p className="text-xs text-zinc-400 font-mono">Fluid Micro-Interactions</p>
            </div>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-3.5 text-left">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#a3e635]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-white">AI Exploration</p>
              <p className="text-xs text-zinc-400 font-mono">Next-Gen Tooling</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
