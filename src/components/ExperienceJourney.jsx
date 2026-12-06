"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Award, BookOpen, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const journeyItems = [
  {
    period: "ONGOING",
    title: "Full-Stack MERN Development Journey",
    institution: "NxtWave • In Progress",
    location: "Intensive Program",
    type: "Industry Training",
    icon: Award,
    accent: "#38bdf8",
    description:
      "Currently advancing through modern MERN stack development: building responsive React frontends, robust Node.js/Express server APIs, and MongoDB database integrations.",
    highlights: ["React.js & State Systems", "Node.js & Express REST APIs", "MongoDB Schema Modeling"],
  },
  {
    period: "2025 — 2027",
    title: "Master of Computer Applications (MCA)",
    institution: "Pursuing",
    location: "Hyderabad, India",
    type: "Degree Program",
    icon: GraduationCap,
    accent: "#a3e635",
    description:
      "Deepening computer science principles, advanced software architecture, database management systems, and scalable full-stack application development paradigms.",
    highlights: ["Advanced Data Structures", "Software Engineering", "Full-Stack Web Architectures"],
  },
  {
    period: "2022 — 2025",
    title: "Bachelor of Science (B.Sc.) in Computer Science",
    institution: "Graduated",
    location: "Hyderabad, India",
    type: "Undergraduate Degree",
    icon: BookOpen,
    accent: "#a855f7",
    description:
      "Solid foundations in computer science theory, algorithms, relational databases with SQL, web fundamentals (HTML/CSS/JS), and Python programming.",
    highlights: ["Core Computer Science", "SQL & Relational Databases", "Python Foundations"],
  },
  {
    period: "CONTINUOUS",
    title: "Applied Programming & Creative Web Motion",
    institution: "Self-Driven Exploration",
    location: "Personal Practice",
    type: "R&D",
    icon: Sparkles,
    accent: "#f43f5e",
    description:
      "Practicing modern interactive engineering, GSAP animations, clean code practices, and exploring Artificial Intelligence tooling to build purposeful web experiences.",
    highlights: ["Interactive Canvas & Motion", "AI Prompting & Workflows", "Responsive Performance"],
  },
];

export default function ExperienceJourney() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".journey-node");

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-hidden border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
                // 03. TRAJECTORY
              </span>
              <div className="h-px bg-white/10 w-24" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Learning & Journey.
            </h2>
          </div>
          <p className="text-sm font-mono text-zinc-400 max-w-md">
            Academic milestones and structured skill development trajectory in software engineering.
          </p>
        </div>

        {/* Minimal Editorial Timeline */}
        <div ref={timelineRef} className="relative pl-6 md:pl-10 border-l border-white/10 flex flex-col gap-12 ml-2 md:ml-6">
          {journeyItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="journey-node relative flex flex-col gap-3 group">
                {/* Glowing Node Dot on Timeline */}
                <div
                  className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 border-[#050505] transition-transform duration-300 group-hover:scale-125"
                  style={{
                    backgroundColor: item.accent,
                    boxShadow: `0 0 14px ${item.accent}80`,
                  }}
                />

                {/* Header line: Period & Type */}
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span
                    className="font-bold tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      color: item.accent,
                      backgroundColor: `${item.accent}15`,
                      border: `1px solid ${item.accent}30`,
                    }}
                  >
                    {item.period}
                  </span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-zinc-400">{item.institution}</span>
                  <span className="text-zinc-600 hidden sm:inline">|</span>
                  <span className="text-zinc-500 hidden sm:inline">{item.location}</span>
                </div>

                {/* Card Container */}
                <div className="p-6 md:p-8 rounded-2xl glass-card glass-card-hover flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-xl md:text-2xl text-white group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-400 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.06]">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-[11px] font-mono px-3 py-1 rounded-md bg-white/[0.03] border border-white/5 text-zinc-300"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
