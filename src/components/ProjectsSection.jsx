"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, Layers, CheckCircle2, X, Terminal, Cpu } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [];

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (projects.length === 0) return;
    const ctx = gsap.context(() => {
      // Animate project rows
      const projectRows = gsap.utils.toArray(".project-row");

      projectRows.forEach((row, i) => {
        const img = row.querySelector(".project-img-wrapper");
        const info = row.querySelector(".project-info");

        gsap.fromTo(
          img,
          { opacity: 0, scale: 0.92, y: 50 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          info,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: row,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
                // 02. SELECTED WORKS
              </span>
              <div className="h-px bg-white/10 w-24" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Featured Projects.
            </h2>
          </div>
          <p className="text-sm font-mono text-zinc-400 max-w-md">
            Engineered with modern frontend methodologies, robust backend services, and deliberate cinematic visual polish.
          </p>
        </div>

        {/* Project Showcase List (Alternating Layout) */}
        <div className="flex flex-col gap-28 md:gap-36">
          {projects.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                className={`project-row grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
                  isEven ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Image Mockup Preview */}
                <div
                  className={`project-img-wrapper relative rounded-3xl p-2.5 bg-[#0e1017] border border-white/10 overflow-hidden group transition-all duration-500 hover:border-white/25 hover:shadow-2xl ${
                    isEven ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7"
                  }`}
                >
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#090a0f]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Metric badge overlay */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10 flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: project.accent }}
                      />
                      <span className="text-[10px] font-mono text-white tracking-wider">
                        {project.metrics}
                      </span>
                    </div>

                    {/* Quick View Button on Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-xs">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-5 py-2.5 rounded-full bg-white text-black font-mono text-xs font-bold tracking-wider hover:bg-[#a3e635] transition-all flex items-center gap-2 shadow-2xl cursor-pointer"
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>INSPECT ARCHITECTURE</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Project Information */}
                <div
                  className={`project-info flex flex-col gap-5 ${
                    isEven ? "lg:col-span-5 lg:col-start-1" : "lg:col-span-5"
                  }`}
                >
                  {/* Category & Index */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-2xl font-bold text-white/20">
                      {project.id}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight hover:text-[#a3e635] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm md:text-base font-sans leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 hover:border-[#a3e635]/50 text-white font-mono text-xs hover:bg-[#a3e635]/10 transition-all cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5 text-[#a3e635]" />
                      <span>TECH SPECS</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-zinc-400 hover:text-white font-mono text-xs transition-colors p-2"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>SOURCE</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-zinc-400 hover:text-[#a3e635] font-mono text-xs transition-colors p-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>LIVE DEMO</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Architecture Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 bg-[#0c0e14] border border-white/20 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="font-mono text-[10px] text-[#a3e635] tracking-widest uppercase">
                  PROJECT SPECIFICATION // {selectedProject.id}
                </span>
                <h4 className="font-display font-extrabold text-2xl text-white mt-1">
                  {selectedProject.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Architecture Details Grid */}
            <div className="mt-6 flex flex-col gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                <span className="text-zinc-500 uppercase tracking-wider">Frontend Layer:</span>
                <span className="text-white font-sans text-sm font-medium">
                  {selectedProject.specs.frontend}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                <span className="text-zinc-500 uppercase tracking-wider">Backend Service:</span>
                <span className="text-white font-sans text-sm font-medium">
                  {selectedProject.specs.backend}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                <span className="text-zinc-500 uppercase tracking-wider">Database & Storage:</span>
                <span className="text-white font-sans text-sm font-medium">
                  {selectedProject.specs.database}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col gap-1">
                <span className="text-zinc-500 uppercase tracking-wider">Deployment & Pipeline:</span>
                <span className="text-[#a3e635] font-sans text-sm font-medium">
                  {selectedProject.specs.architecture}
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors cursor-pointer"
              >
                CLOSE
              </button>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl bg-[#a3e635] text-black font-mono text-xs font-bold hover:bg-[#bef264] transition-all flex items-center gap-1.5"
              >
                <span>OPEN PREVIEW</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
