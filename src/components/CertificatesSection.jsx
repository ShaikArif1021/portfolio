"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ExternalLink, FileText, Maximize2, X, ShieldCheck } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const certificates = [
  {
    id: "python-foundations",
    title: "Programming Foundations with Python",
    issuer: "NxtWave Intensive",
    date: "Sep 21, 2026",
    category: "technical",
    skills: ["Python", "Problem Solving"],
    image: "/certificates/images/python-foundations.png",
    pdfUrl: "/certificates/pdfs/python-foundations.pdf",
    verifyUrl: "https://certificates.ccbp.in/intensive/programming-foundations?id=YDYUBJBTHE",
    credentialId: "YDYUBJBTHE",
    accent: "#a3e635",
  },
  {
    id: "intro-to-databases",
    title: "Introduction to Databases",
    issuer: "NxtWave Intensive",
    date: "May 24, 2026",
    category: "technical",
    skills: ["SQL", "Relational DB"],
    image: "/certificates/images/intro-to-databases.png",
    pdfUrl: "/certificates/pdfs/intro-to-databases.pdf",
    verifyUrl: "https://certificates.ccbp.in/intensive/introduction-to-databases?id=ZFPXHYUAXN",
    credentialId: "ZFPXHYUAXN",
    accent: "#38bdf8",
  },
  {
    id: "ai-prompters",
    title: "1 Million Prompters Initiative",
    issuer: "Dubai Centre for AI & Dubai Future Foundation",
    date: "2026",
    category: "ai-analytics",
    skills: ["AI Systems", "Prompt Engineering"],
    image: "/certificates/images/ai-prompters.jpg",
    pdfUrl: "/certificates/pdfs/ai-prompters.pdf",
    verifyUrl: null,
    credentialId: null,
    accent: "#38bdf8",
  },
  {
    id: "xpm-fundamentals",
    title: "XPM 4.0 Fundamentals",
    issuer: "NxtWave CCBP 4.0 Intensive",
    date: "May 23, 2026",
    category: "mindset",
    skills: ["Personal Identity", "Integrity", "Goals & Priorities"],
    image: "/certificates/images/xpm-fundamentals.png",
    pdfUrl: "/certificates/pdfs/xpm-fundamentals.pdf",
    verifyUrl: "https://certificates.ccbp.in/intensive/xpm-4-0-fundamentals?id=BXHGNAYLVT",
    credentialId: "BXHGNAYLVT",
    accent: "#f59e0b",
  },
  {
    id: "flexcoders-data-analytics",
    title: "Data Analytics Webinar",
    issuer: "FlexCoders",
    date: "Dec 17, 2025",
    category: "ai-analytics",
    skills: ["Data Processing", "Visualization", "Insights"],
    image: null,
    pdfUrl: "/certificates/pdfs/flexcoders-data-analytics.pdf",
    verifyUrl: null,
    credentialId: null,
    accent: "#22c55e",
  },
  {
    id: "30-days-coding",
    title: "#30DaysOfCode Consistency Challenge",
    issuer: "NxtWave CCBP 4.0",
    date: "Dec 2025",
    category: "technical",
    skills: ["Consistent Coding", "CCBP 4.0"],
    image: "/certificates/images/30-days-coding-challenge.png",
    pdfUrl: null,
    verifyUrl: null,
    credentialId: null,
    accent: "#60a5fa",
  },
  {
    id: "responsive-website",
    title: "Build Your Own Responsive Website",
    issuer: "NxtWave Intensive",
    date: "Nov 19, 2025",
    category: "technical",
    skills: ["Bootstrap", "Flexbox", "Responsive UI"],
    image: "/certificates/images/responsive-website.png",
    pdfUrl: "/certificates/pdfs/responsive-website.pdf",
    verifyUrl: "https://certificates.ccbp.in/intensive/responsive-website?id=TECCWAFQZM",
    credentialId: "TECCWAFQZM",
    accent: "#a855f7",
  },
  {
    id: "static-website",
    title: "Build Your Own Static Website",
    issuer: "NxtWave Intensive",
    date: "Oct 28, 2025",
    category: "technical",
    skills: ["HTML5", "CSS3", "Bootstrap"],
    image: "/certificates/images/static-website.png",
    pdfUrl: "/certificates/pdfs/static-website.pdf",
    verifyUrl: "https://certificates.ccbp.in/intensive/static-website?id=OZKFWSBKBJ",
    credentialId: "OZKFWSBKBJ",
    accent: "#f43f5e",
  },
];

const filterTabs = [
  { id: "all", label: "ALL CREDENTIALS", count: certificates.length },
  {
    id: "technical",
    label: "CORE TECH",
    count: certificates.filter((c) => c.category === "technical").length,
  },
  {
    id: "ai-analytics",
    label: "AI & ANALYTICS",
    count: certificates.filter((c) => c.category === "ai-analytics").length,
  },
  {
    id: "mindset",
    label: "MINDSET",
    count: certificates.filter((c) => c.category === "mindset").length,
  },
];

export default function CertificatesSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedCert, setSelectedCert] = useState(null);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const visibleCerts =
    activeFilter === "all"
      ? certificates
      : certificates.filter((c) => c.category === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".certs-header",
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

  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out" }
      );
    }
  }, [activeFilter]);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative w-full py-28 md:py-36 bg-[#050505] overflow-hidden border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="certs-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#a3e635] tracking-widest uppercase">
                {"// 04. CREDENTIALS"}
              </span>
              <div className="h-px bg-white/10 w-24" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight">
              Verified Certificates.
            </h2>
          </div>
          <p className="text-sm font-mono text-zinc-400 max-w-md">
            Documented milestones in Python, SQL databases, responsive web engineering, AI prompting, and data analytics.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-white/[0.08]">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-mono text-xs tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#a3e635] text-black font-bold shadow-[0_0_20px_rgba(163,230,53,0.28)]"
                    : "glass-card text-zinc-300 hover:text-white hover:border-white/20"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-black/15 text-black" : "bg-white/10 text-zinc-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleCerts.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl glass-card glass-card-hover overflow-hidden flex flex-col justify-between group"
            >
              {/* Certificate Preview Frame */}
              <div
                onClick={() => setSelectedCert(cert)}
                className="relative w-full aspect-[16/11] bg-[#0a0c12] border-b border-white/10 overflow-hidden cursor-pointer"
              >
                {cert.image ? (
                  <Image
                    src={cert.image}
                    alt={`${cert.title} Certificate`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                ) : (
                  /* Styled fallback preview for vector PDF certificate */
                  <div className="w-full h-full p-5 bg-gradient-to-br from-zinc-100 via-white to-emerald-50 text-zinc-900 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-extrabold text-sm tracking-tight text-emerald-700">
                        FlexCoders
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-600/10 border border-emerald-600/30 font-mono text-[9px] font-bold text-emerald-800">
                        PDF CERTIFICATE
                      </span>
                    </div>
                    <div className="text-center my-auto">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                        Certificate of Participation
                      </p>
                      <p className="font-display font-bold text-lg text-zinc-900 mt-1">
                        N. Arif
                      </p>
                      <p className="text-[11px] text-zinc-600 mt-1">
                        Data Analytics Webinar • Dec 17, 2025
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 border-t border-zinc-200 pt-2">
                      <span>Pallerla Sairam • Manager</span>
                      <span>DATA ANALYTICS</span>
                    </div>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="px-4 py-2 rounded-full bg-white text-black font-mono text-[11px] font-bold tracking-wider flex items-center gap-1.5 shadow-xl">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>VIEW CERTIFICATE</span>
                  </span>
                </div>

                {/* Verified corner dot */}
                {cert.verifyUrl && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3 text-[#a3e635]" />
                    <span className="font-mono text-[9px] text-white tracking-wider">
                      VERIFIED
                    </span>
                  </div>
                )}
              </div>

              {/* Card Metadata */}
              <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-400 mb-1.5">
                    <span className="truncate">{cert.issuer}</span>
                    <span className="shrink-0 text-zinc-500">{cert.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#a3e635] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="pt-3 mt-1 border-t border-white/[0.08] flex items-center justify-between gap-2 font-mono text-[11px]">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="flex items-center gap-1.5 text-zinc-300 hover:text-[#a3e635] transition-colors cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-[#a3e635]" />
                    <span>INSPECT</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF</span>
                      </a>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-[#a3e635] hover:text-[#bef264] transition-colors"
                      >
                        <span>VERIFY</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-[#0b0d13] border border-white/20 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 px-6 border-b border-white/10 flex items-center justify-between bg-[#11141c]">
              <div>
                <p className="font-mono text-[10px] text-[#a3e635] tracking-widest uppercase">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
                <h4 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                  {selectedCert.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-all cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Full Viewer */}
            <div className="relative w-full h-[60vh] sm:h-[68vh] bg-[#07090d] flex items-center justify-center p-4">
              {selectedCert.image ? (
                <div className="relative w-full h-full">
                  <Image
                    src={selectedCert.image}
                    alt={`${selectedCert.title} Full Preview`}
                    fill
                    sizes="(max-width: 1024px) 95vw, 900px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <iframe
                  src={`${selectedCert.pdfUrl}#toolbar=0&navpanes=0`}
                  title={selectedCert.title}
                  className="w-full h-full rounded-xl border border-white/10 bg-white"
                />
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 px-6 border-t border-white/10 bg-[#0d0f15] flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-[11px] text-zinc-400">
                {selectedCert.credentialId ? (
                  <span>
                    Credential ID:{" "}
                    <strong className="text-white">{selectedCert.credentialId}</strong>
                  </span>
                ) : (
                  <span>Verified Document in Portfolio Archive</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>OPEN PDF</span>
                  </a>
                )}
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#a3e635] hover:bg-[#bef264] text-black font-mono text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <span>VERIFY ONLINE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
