"use client";

export default function TechMarquee() {
  const technologies = [
    { name: "React.js", category: "FRONTEND" },
    { name: "JavaScript (ES6+)", category: "LANG" },
    { name: "Node.js", category: "RUNTIME" },
    { name: "Express.js", category: "BACKEND" },
    { name: "MongoDB", category: "DATABASE" },
    { name: "Python", category: "LANG" },
    { name: "SQL", category: "QUERY" },
    { name: "Next.js", category: "FRAMEWORK" },
    { name: "HTML5 & CSS3", category: "CORE" },
    { name: "Bootstrap", category: "UI" },
    { name: "Git & GitHub", category: "DEV-OPS" },
    { name: "RESTful APIs", category: "ARCH" },
    { name: "GSAP & Motion", category: "ANIMATION" },
    { name: "Tailwind CSS", category: "STYLING" },
  ];

  // Duplicate for seamless 100% infinite marquee loop
  const marqueeItems = [...technologies, ...technologies, ...technologies];

  return (
    <div className="relative w-full py-7 bg-[#08090d] border-y border-white/[0.08] overflow-hidden select-none">
      {/* Left/Right vignette gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee flex items-center gap-6">
        {marqueeItems.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-3.5 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-[#a3e635]/40 hover:bg-[#a3e635]/5 transition-all shrink-0 cursor-default group"
          >
            {/* Minimal lime green square accent symbol matching reference screenshot 4 */}
            <span className="w-2 h-2 rounded-[2px] bg-[#a3e635] shadow-[0_0_8px_rgba(163,230,53,0.6)] group-hover:scale-125 transition-transform" />

            <span className="font-display font-bold text-sm tracking-wide text-zinc-200 group-hover:text-white transition-colors">
              {tech.name}
            </span>

            <span className="text-[9px] font-mono tracking-widest text-zinc-500 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/5">
              {tech.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
