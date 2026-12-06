"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layout, Server, Database, Code, Wrench, Check } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: Layout,
    description: "Building responsive, accessible, and high-performance interactive interfaces.",
    skills: [
      { name: "React.js", level: "Advanced", desc: "Component Architecture, Hooks, Context, State Management" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Async/Await, Closures, DOM Manipulation, Event Loop" },
      { name: "HTML5 & CSS3", level: "Mastery", desc: "Semantic Markup, Modern Flexbox & Grid, CSS Variables" },
      { name: "Tailwind CSS", level: "Advanced", desc: "Utility-First, Responsive Design, Custom Config" },
      { name: "Bootstrap", level: "Experienced", desc: "Rapid Responsive Prototyping, Grid System" },
      { name: "GSAP & Motion", level: "Proficient", desc: "ScrollTrigger, Timeline Choreography, Micro-interactions" },
    ],
  },
  {
    id: "backend",
    title: "Backend Services",
    icon: Server,
    description: "Designing scalable REST APIs and secure server-side logic.",
    skills: [
      { name: "Node.js", level: "Proficient", desc: "Asynchronous runtime, Event-driven architecture, NPM ecosystem" },
      { name: "Express.js", level: "Proficient", desc: "RESTful Routing, Middleware Pipeline, JWT Authentication" },
      { name: "RESTful Architecture", level: "Advanced", desc: "API conventions, HTTP status codes, structured JSON payloads" },
      { name: "API Security", level: "Proficient", desc: "CORS configuration, Helmet headers, payload sanitization" },
    ],
  },
  {
    id: "database",
    title: "Databases & Storage",
    icon: Database,
    description: "Structuring schemas, indexing, and executing reliable data queries.",
    skills: [
      { name: "MongoDB", level: "Proficient", desc: "Document modeling, Mongoose ORM, Aggregation pipelines" },
      { name: "SQL", level: "Proficient", desc: "Relational queries, Joins, Indexing, Data integrity" },
      { name: "Schema Design", level: "Proficient", desc: "Normalization vs Denormalization, Relationship mapping" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: Code,
    description: "Foundational and modern programming syntax and paradigms.",
    skills: [
      { name: "JavaScript", level: "Advanced", desc: "Full-stack development, modern ESNext features" },
      { name: "Python", level: "Proficient", desc: "Algorithmic problem solving, data scripts, automation" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: Wrench,
    description: "Professional developer toolchain and version control.",
    skills: [
      { name: "Git & GitHub", level: "Proficient", desc: "Version control, Branching, PR review workflow" },
      { name: "VS Code", level: "Advanced", desc: "Customized debugging, linting, productivity extensions" },
      { name: "Postman", level: "Proficient", desc: "API testing, payload inspection, environment variables" },
      { name: "npm & Package Ecosystem", level: "Proficient", desc: "Dependency management, build pipelines" },
    ],
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState("frontend");
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  const currentCategory = skillCategories.find((c) => c.id === activeTab) || skillCategories[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate skill card change on tab switch
  useEffect(() => {
    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [activeTab]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-hidden border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="skills-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
                // 02. CAPABILITIES
              </span>
              <div className="h-px bg-white/10 w-24" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Technical Stack.
            </h2>
          </div>
          <p className="text-sm font-mono text-zinc-400 max-w-md">
            Deliberate focus on modern full-stack web technologies, clean code principles, and reactive frontend experiences.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-white/[0.08]">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === activeTab;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl font-mono text-xs tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#a3e635] text-black font-bold shadow-[0_0_20px_rgba(163,230,53,0.3)] scale-[1.02]"
                    : "glass-card text-zinc-300 hover:text-white hover:border-white/20"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="uppercase">{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm font-sans text-zinc-400">
            {currentCategory.description}
          </p>
          <span className="text-xs font-mono text-zinc-500">
            {currentCategory.skills.length} MODULES INDEXED
          </span>
        </div>

        {/* Skills Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {currentCategory.skills.map((skill, idx) => (
            <div
              key={skill.name}
              className="p-6 rounded-2xl glass-card glass-card-hover flex flex-col justify-between gap-4 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-xl text-white mt-1 group-hover:text-[#a3e635] transition-colors">
                    {skill.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
                  <Check className="w-3 h-3 text-[#a3e635]" />
                  <span className="font-mono text-[10px] text-zinc-300">
                    {skill.level}
                  </span>
                </div>
              </div>

              <p className="text-xs font-sans text-zinc-400 leading-relaxed">
                {skill.desc}
              </p>

              {/* Minimalist terminal-like bottom status */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>STATUS: VERIFIED</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#a3e635]/60" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
