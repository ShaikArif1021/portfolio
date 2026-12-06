"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection({ onOpenAura }) {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const portraitRef = useRef(null);
  const orbitalRef = useRef(null);
  const infoLeftRef = useRef(null);
  const infoRightRef = useRef(null);
  const bottomBarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial Reveal Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Orbital circles reveal
      tl.fromTo(
        ".hero-orbital-ring",
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.8, stagger: 0.15, ease: "expo.out" },
        0
      );

      // Huge PORTFOLIO letters reveal
      tl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: "power4.out" },
        0.2
      );

      // Shaik Arif Portrait cutout reveal
      tl.fromTo(
        portraitRef.current,
        { y: 120, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" },
        0.4
      );

      // Side info text elements reveal
      tl.fromTo(
        [infoLeftRef.current, infoRightRef.current, bottomBarRef.current],
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 },
        0.8
      );

      // 2. Scroll-Driven Parallax Animations
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
        onUpdate: (self) => {
          const progress = self.progress;
          // Portrait moves down slower, giving depth
          if (portraitRef.current) {
            gsap.to(portraitRef.current, {
              y: progress * 140,
              scale: 1 + progress * 0.05,
              duration: 0.1,
              overwrite: "auto",
            });
          }
          // Giant text scrolls up slightly and fades
          if (titleRef.current) {
            gsap.to(titleRef.current, {
              y: progress * -90,
              opacity: 1 - progress * 0.65,
              duration: 0.1,
              overwrite: "auto",
            });
          }
          // Orbital circles scale out
          if (orbitalRef.current) {
            gsap.to(orbitalRef.current, {
              scale: 1 + progress * 0.25,
              opacity: 1 - progress * 0.8,
              duration: 0.1,
              overwrite: "auto",
            });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-[#050505] pt-24 pb-8 select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none hero-orbital-glow z-0" />

      {/* 1. Subtle Concentric Orbital Circle Outlines */}
      <div
        ref={orbitalRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-[1200px] h-[1200px] flex items-center justify-center"
      >
        {/* Ring 1 - Outer */}
        <div className="hero-orbital-ring absolute w-[1050px] h-[1050px] rounded-full border border-white/[0.04] orbital-spin-slow">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/20" />
        </div>
        {/* Ring 2 */}
        <div className="hero-orbital-ring absolute w-[820px] h-[820px] rounded-full border border-dashed border-white/[0.05] orbital-spin-reverse" />
        {/* Ring 3 */}
        <div className="hero-orbital-ring absolute w-[620px] h-[620px] rounded-full border border-white/[0.06]">
          <div className="absolute bottom-6 right-24 w-1.5 h-1.5 rounded-full bg-[#a3e635]/60" />
        </div>
        {/* Ring 4 - Inner */}
        <div className="hero-orbital-ring absolute w-[420px] h-[420px] rounded-full border border-white/[0.07] bg-radial from-[#a3e635]/[0.02] to-transparent" />
      </div>

      {/* Top Spacer for balance */}
      <div className="w-full h-4" />

      {/* 2. Main Hero Layered Composition (Typography + Portrait Cutout) */}
      <div className="relative w-full max-w-[1550px] mx-auto flex items-center justify-center min-h-[580px] lg:min-h-[680px]">
        {/* Giant PORTFOLIO Typography (Layer 1 - Behind Portrait) */}
        <div
          ref={titleRef}
          className="absolute inset-0 flex items-center justify-center -translate-y-10 md:-translate-y-14 z-10 pointer-events-none px-4"
        >
          <h1 className="font-display font-extrabold text-[11.2vw] sm:text-[11.5vw] lg:text-[11.6vw] xl:text-[11rem] tracking-tight leading-none text-silver-gradient text-center uppercase whitespace-nowrap select-none drop-shadow-2xl">
            PORTFOLIO
          </h1>
        </div>

        {/* Shaik Arif Portrait (Layer 2 - In Front of Typography) */}
        <div
          ref={portraitRef}
          className="relative z-20 w-[260px] sm:w-[320px] md:w-[380px] lg:w-[430px] xl:w-[470px] flex items-end justify-center pointer-events-none mt-20 md:mt-20"
        >
          <div className="relative w-full aspect-[982/936]">
            <Image
              src="/images/arif_hero_portrait.png"
              alt="Shaik Arif — Developer"
              fill
              priority
              sizes="(max-width: 768px) 320px, (max-width: 1200px) 430px, 470px"
              className="object-contain object-bottom drop-shadow-[0_20px_45px_rgba(0,0,0,0.9)]"
            />
            {/* Subtle bottom fade gradient to integrate portrait smoothly into section bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Left Side Details: Title & Availability (Matching Reference Screenshot 2) */}
        <div
          ref={infoLeftRef}
          className="absolute left-6 md:left-12 lg:left-16 bottom-6 md:bottom-12 z-30 flex flex-col gap-2 max-w-xs"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3e635] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#a3e635]"></span>
            </span>
            <span className="text-[10px] md:text-[11px] font-mono tracking-widest text-[#a3e635] uppercase font-semibold">
              Available for Collaboration
            </span>
          </div>

          <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-white tracking-tight leading-tight">
            Software Developer
          </h2>
          <p className="text-xs md:text-sm font-sans text-zinc-400 font-medium">
            & Creative Frontend Specialist
          </p>
          <p className="text-[11px] font-mono text-zinc-500 mt-1">
            Hyderabad, India • MCA 2nd Year
          </p>
        </div>

        {/* Right Side Details: Interactive Prompt / AURA pill */}
        <div
          ref={infoRightRef}
          className="hidden md:flex absolute right-6 md:right-12 lg:right-16 bottom-6 md:bottom-12 z-30 flex-col items-end gap-2 text-right"
        >
          <button
            onClick={onOpenAura}
            className="group flex items-center gap-2.5 px-4 py-2 rounded-full glass-card hover:border-[#a3e635]/40 transition-all pointer-events-auto cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-pulse" />
            <span className="text-xs font-mono text-zinc-300 group-hover:text-white">
              AI GUIDE // MEET AURA
            </span>
            <Sparkles className="w-3.5 h-3.5 text-[#a3e635] group-hover:rotate-12 transition-transform" />
          </button>
          <span className="text-[10px] font-mono text-zinc-500 tracking-wider">
            ASK QUESTIONS ABOUT ARIF
          </span>
        </div>
      </div>

      {/* 3. Bottom Bar: Scroll Indicator & Coordinates */}
      <div
        ref={bottomBarRef}
        className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between pt-6 border-t border-white/[0.06] text-[11px] font-mono text-zinc-500 tracking-widest uppercase"
      >
        <div className="flex items-center gap-2">
          <span className="text-[#a3e635]">LOC</span>
          <span>17.3850° N, 78.4867° E</span>
        </div>

        <a
          href="#intro"
          className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
        >
          <span className="text-[10px] tracking-widest font-mono">SCROLL TO EXPLORE</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#a3e635] group-hover:translate-y-1 transition-transform" />
        </a>

        <div className="hidden sm:flex items-center gap-2">
          <span>IDENTITY</span>
          <span className="text-zinc-300 font-semibold">SHAIK ARIF</span>
        </div>
      </div>
    </section>
  );
}
