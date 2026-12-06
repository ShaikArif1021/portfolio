"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, MapPin, Sparkles, ArrowRight, Move } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection({ onOpenAura }) {
  const sectionRef = useRef(null);
  const imageCardRef = useRef(null);
  const hangWrapperRef = useRef(null);
  const cardRef = useRef(null);
  const tieShadowRef = useRef(null);
  const tieRimRef = useRef(null);
  const tieStrapRef = useRef(null);
  const tieWeaveRef = useRef(null);
  const tieSheenRef = useRef(null);
  const tieStitchRef = useRef(null);
  const claspRef = useRef(null);
  const contentRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const physRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    vAngle: 0,
    targetX: 0,
    targetY: 0,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
    dragging: false,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left portrait wrapper entrance
      gsap.fromTo(
        imageCardRef.current,
        { opacity: 0, x: -60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Right content stagger
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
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

  // Flexible hanging-tie & spring-pendulum physics loop
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;
      const p = physRef.current;

      if (p.dragging) {
        const prevX = p.x;
        const prevY = p.y;
        const follow = 1 - Math.pow(1 - 0.34, dt);
        p.x += (p.targetX - p.x) * follow;
        p.y += (p.targetY - p.y) * follow;
        p.vx = (p.x - prevX) / Math.max(dt, 0.25);
        p.vy = (p.y - prevY) / Math.max(dt, 0.25);

        const targetAngle = clamp(-p.x * 0.13 - p.vx * 0.38, -28, 28);
        const prevAngle = p.angle;
        p.angle += (targetAngle - p.angle) * (1 - Math.pow(1 - 0.26, dt));
        p.vAngle = (p.angle - prevAngle) / Math.max(dt, 0.25);
      } else {
        // Spring return + pendulum oscillation when released
        const stiffness = 0.085;
        const damping = 0.13;
        const ax = -stiffness * p.x - damping * p.vx;
        const ay = -stiffness * p.y - damping * p.vy;

        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const aAngle = -0.075 * p.angle - 0.095 * p.vAngle - p.vx * 0.055;
        p.vAngle += aAngle * dt;
        p.angle += p.vAngle * dt;
      }

      // Subtle idle ambient sway once settled
      const settled =
        !p.dragging &&
        Math.abs(p.x) < 0.4 &&
        Math.abs(p.y) < 0.4 &&
        Math.abs(p.vx) < 0.05 &&
        Math.abs(p.vy) < 0.05 &&
        Math.abs(p.angle) < 0.25;
      const idleSway = settled ? Math.sin(now * 0.0014) * 0.85 : 0;

      const renderAngle = p.angle + idleSway;
      const tiltY = clamp(p.x * 0.08, -14, 14);
      const tiltX = clamp(-p.y * 0.05, -10, 10);
      const stretchY = 1 + clamp(p.y / 1400, -0.025, 0.045);
      const scaleX = 1 / Math.sqrt(stretchY);

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1000px) translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${renderAngle.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scaleX(${scaleX.toFixed(4)}) scaleY(${stretchY.toFixed(4)})`;
      }

      // Update flexible SVG tie connecting fixed anchor to card's top clip
      const width = hangWrapperRef.current ? hangWrapperRef.current.clientWidth : 430;
      const anchorX = width / 2;
      const anchorY = 14;
      const clipX = anchorX + p.x;
      const clipY = 92 + p.y;

      const midX = (anchorX + clipX) / 2;
      const midY = (anchorY + clipY) / 2;
      const ctrlX = midX - p.x * 0.14 - p.vx * 1.4;
      const ctrlY = midY + Math.max(0, 10 - p.y * 0.12);
      const pathD = `M ${anchorX.toFixed(1)} ${anchorY} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${clipX.toFixed(1)} ${clipY.toFixed(1)}`;

      if (tieShadowRef.current) tieShadowRef.current.setAttribute("d", pathD);
      if (tieRimRef.current) tieRimRef.current.setAttribute("d", pathD);
      if (tieStrapRef.current) tieStrapRef.current.setAttribute("d", pathD);
      if (tieWeaveRef.current) tieWeaveRef.current.setAttribute("d", pathD);
      if (tieSheenRef.current) tieSheenRef.current.setAttribute("d", pathD);
      if (tieStitchRef.current) tieStitchRef.current.setAttribute("d", pathD);
      if (claspRef.current) {
        claspRef.current.setAttribute(
          "transform",
          `translate(${clipX.toFixed(1)}, ${clipY.toFixed(1)}) rotate(${(renderAngle * 0.5).toFixed(1)})`
        );
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Pointer drag listeners
  useEffect(() => {
    const softClamp = (val, limit) => limit * Math.tanh(val / limit);

    const handlePointerMove = (e) => {
      const p = physRef.current;
      if (!p.dragging) return;
      const rawX = p.startX + (e.clientX - p.startClientX);
      const rawY = p.startY + (e.clientY - p.startClientY);
      p.targetX = softClamp(rawX, 175);
      p.targetY = softClamp(rawY, 130);
    };

    const handlePointerUp = () => {
      if (!physRef.current.dragging) return;
      physRef.current.dragging = false;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);

  const handleCardPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const p = physRef.current;
    p.dragging = true;
    p.startClientX = e.clientX;
    p.startClientY = e.clientY;
    p.startX = p.x;
    p.startY = p.y;
    p.targetX = p.x;
    p.targetY = p.y;
    setIsDragging(true);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
            // 01. PROFILE
          </span>
          <div className="h-px bg-white/10 flex-1 max-w-xs" />
        </div>

        {/* Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Flexible Hanging-Tie Draggable Portrait */}
          <div ref={imageCardRef} className="lg:col-span-5 flex justify-center">
            <div
              ref={hangWrapperRef}
              className="relative w-full max-w-[430px] pt-[92px] pb-4 flex flex-col items-center select-none"
            >
              {/* Fixed Top Precision CNC Anchor Mount */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#2b303f] to-[#0e1017] p-[2px] shadow-[0_6px_18px_rgba(0,0,0,0.9)]">
                  <div className="w-full h-full rounded-full bg-[#0a0c12] border border-white/15 flex items-center justify-center relative">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#a3e635] shadow-[0_0_12px_#a3e635]" />
                    <span className="absolute inset-0 rounded-full ring-1 ring-[#a3e635]/25 animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Dynamic Luxury Woven Tie & Brushed-Titanium Hardware SVG */}
              <svg
                className="pointer-events-none absolute top-0 left-0 w-full h-[120px] overflow-visible z-20"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="tieChromeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#525866" />
                    <stop offset="35%" stopColor="#d4d8e2" />
                    <stop offset="65%" stopColor="#7a8194" />
                    <stop offset="100%" stopColor="#353a47" />
                  </linearGradient>
                  <linearGradient id="tieFerruleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2e3342" />
                    <stop offset="50%" stopColor="#161922" />
                    <stop offset="100%" stopColor="#090b10" />
                  </linearGradient>
                  <pattern
                    id="tieWeavePattern"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
                    <line x1="4" y1="0" x2="4" y2="8" stroke="rgba(0,0,0,0.5)" strokeWidth="2" />
                  </pattern>
                  <filter id="tieSoftShadow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.5" />
                  </filter>
                  <filter id="tieLimeGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* 1. Ambient blurred drop shadow */}
                <path
                  ref={tieShadowRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="rgba(0,0,0,0.85)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  filter="url(#tieSoftShadow)"
                />

                {/* 2. Brushed-silver outer edge piping */}
                <path
                  ref={tieRimRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="url(#tieChromeGrad)"
                  strokeOpacity="0.45"
                  strokeWidth="14"
                  strokeLinecap="round"
                />

                {/* 3. Deep carbon-obsidian strap body */}
                <path
                  ref={tieStrapRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="#0f1219"
                  strokeWidth="11.5"
                  strokeLinecap="round"
                />

                {/* 4. Woven diagonal carbon-twill texture */}
                <path
                  ref={tieWeaveRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="url(#tieWeavePattern)"
                  strokeWidth="10"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />

                {/* 5. Satin center rib sheen */}
                <path
                  ref={tieSheenRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* 6. Precision glowing lime fiber filament */}
                <path
                  ref={tieStitchRef}
                  d="M 215 14 Q 215 53 215 92"
                  fill="none"
                  stroke="#a3e635"
                  strokeOpacity="0.9"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  filter="url(#tieLimeGlow)"
                />

                {/* Brushed-Titanium Ferrule, Swivel & Clasp Assembly */}
                <g ref={claspRef} transform="translate(215, 92)">
                  {/* Tapered metal ferrule crimping the strap */}
                  <path
                    d="M -9 -17 L 9 -17 L 7 -6 L -7 -6 Z"
                    fill="url(#tieFerruleGrad)"
                    stroke="url(#tieChromeGrad)"
                    strokeWidth="1.1"
                  />
                  {/* Micro rivet accents on ferrule */}
                  <circle cx="-4" cy="-11.5" r="1" fill="#a3e635" opacity="0.8" />
                  <circle cx="4" cy="-11.5" r="1" fill="#a3e635" opacity="0.8" />

                  {/* Brushed-chrome swivel collar */}
                  <rect
                    x="-4.5"
                    y="-6"
                    width="9"
                    height="4.5"
                    rx="1.5"
                    fill="url(#tieChromeGrad)"
                  />

                  {/* Interlocking carabiner ring & clasp jaw */}
                  <path
                    d="M -6.5 -1.5 C -8 6, -6 11, 0 11 C 6 11, 8 6, 6.5 -1.5 Z"
                    fill="#11141c"
                    stroke="url(#tieChromeGrad)"
                    strokeWidth="2"
                  />
                  {/* Center locking gate dot */}
                  <circle
                    cx="0"
                    cy="5"
                    r="2.4"
                    fill="#080a0f"
                    stroke="#a3e635"
                    strokeWidth="1.3"
                  />
                </g>
              </svg>

              {/* Draggable Flexible Portrait Card */}
              <div
                ref={cardRef}
                onPointerDown={handleCardPointerDown}
                style={{ transformOrigin: "50% 0%", touchAction: "none" }}
                className={`relative z-10 w-full rounded-3xl p-3 bg-[#0d0f14]/90 border shadow-2xl overflow-hidden group will-change-transform transition-[border-color,box-shadow] duration-200 ${
                  isDragging
                    ? "cursor-grabbing border-[#a3e635]/60 shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
                    : "cursor-grab border-white/10 hover:border-[#a3e635]/35"
                }`}
              >
                {/* Top Punch Slot for Tie Clip */}
                <div className="mx-auto mb-2.5 w-10 h-1.5 rounded-full bg-black/80 border border-white/15" />

                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#12151e]">
                  <Image
                    src="/images/arif_about_portrait.jpg"
                    alt="Shaik Arif Portrait"
                    fill
                    draggable={false}
                    sizes="(max-width: 768px) 100vw, 430px"
                    className="object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out pointer-events-none"
                  />
                  {/* Vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-transparent to-black/30 pointer-events-none" />

                  {/* Top-right drag hint pill */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-1.5 pointer-events-none">
                    <Move className="w-3 h-3 text-[#a3e635]" />
                    <span className="font-mono text-[9px] text-zinc-200 tracking-wider uppercase">
                      {isDragging ? "SWINGING" : "DRAG ME"}
                    </span>
                  </div>

                  {/* Bottom status badge overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#08090d]/80 backdrop-blur-md border border-white/10 flex items-center justify-between pointer-events-none">
                    <div>
                      <p className="font-display font-bold text-xs text-white uppercase tracking-wider">
                        Shaik Arif
                      </p>
                      <p className="font-mono text-[10px] text-zinc-400">
                        Developer • Hyderabad
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#a3e635]/15 border border-[#a3e635]/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635] animate-pulse" />
                      <span className="font-mono text-[9px] text-[#a3e635] font-semibold">
                        ACTIVE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Corner accent details */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-[#a3e635]/60 pointer-events-none" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-[#a3e635]/60 pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-[#a3e635]/60 pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-[#a3e635]/60 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Bio & Education */}
          <div ref={contentRef} className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Transforming Ideas Into Functional Digital Experiences.
            </h2>

            <blockquote className="p-6 rounded-2xl glass-card border-l-4 border-l-[#a3e635] text-zinc-300 font-sans text-base md:text-lg leading-relaxed italic">
              "I'm a developer passionate about building modern, interactive, and responsive web experiences. I enjoy exploring new technologies, solving problems, and transforming ideas into functional digital experiences."
            </blockquote>

            {/* Structured Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {/* Education Card */}
              <div className="p-5 rounded-2xl glass-card glass-card-hover flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#a3e635]">
                  <GraduationCap className="w-5 h-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                    Academics
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-base">
                  Master of Computer Applications (MCA)
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  Pursuing (2025 — 2027) • Hyderabad, India
                </p>
                <div className="mt-2 pt-2 border-t border-white/10 text-xs text-zinc-400">
                  <span className="text-zinc-500 font-mono">Prior:</span> B.Sc. Computer Science (2022 — 2025)
                </div>
              </div>

              {/* Location & Focus Card */}
              <div className="p-5 rounded-2xl glass-card glass-card-hover flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#a3e635]">
                  <MapPin className="w-5 h-5" />
                  <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                    Location & Scope
                  </span>
                </div>
                <h3 className="font-display font-bold text-white text-base">
                  Hyderabad, Telangana
                </h3>
                <p className="text-xs font-mono text-zinc-400">
                  Open for Remote & On-Site Opportunities
                </p>
                <div className="mt-2 pt-2 border-t border-white/10 text-xs text-zinc-400">
                  <span className="text-zinc-500 font-mono">Specialty:</span> MERN Stack & Creative Web
                </div>
              </div>
            </div>

            {/* Interactive Callout (matching Screenshot 4 "Meet AURA") */}
            <div className="mt-4 p-6 rounded-2xl bg-gradient-to-r from-[#0c0e14] via-[#10141d] to-[#0c0e14] border border-[#a3e635]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 text-[#a3e635]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-bold text-white text-sm">
                    Curious about my work?
                  </p>
                  <p className="text-xs text-zinc-400 font-sans">
                    Meet <strong className="text-white">AURA</strong>, your interactive guide to my technical stack, education, and journey.
                  </p>
                </div>
              </div>

              <button
                onClick={onOpenAura}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs font-bold tracking-wider hover:bg-[#a3e635] hover:text-black transition-all shrink-0 cursor-pointer shadow-lg"
              >
                <span>MEET AURA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
