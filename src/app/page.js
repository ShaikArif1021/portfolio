"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CinematicIntro from "@/components/CinematicIntro";
import AboutSection from "@/components/AboutSection";
import TechMarquee from "@/components/TechMarquee";
import SkillsSection from "@/components/SkillsSection";
import ExperienceJourney from "@/components/ExperienceJourney";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";
import AuraAssistantModal from "@/components/AuraAssistantModal";
import FloatingAuraBadge from "@/components/FloatingAuraBadge";
import SoundAmbienceToggle from "@/components/SoundAmbienceToggle";

export default function Home() {
  const [auraOpen, setAuraOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-[#ededed] overflow-x-hidden">
      {/* 1. Fixed Minimal Navigation */}
      <Navbar onOpenAura={() => setAuraOpen(true)} />

      {/* 2. Hero Section — Highest Priority (Layered Portrait + Giant PORTFOLIO) */}
      <HeroSection onOpenAura={() => setAuraOpen(true)} />

      {/* 3. Cinematic Intro Transition ("IMAGINE. BUILD. CREATE.") */}
      <CinematicIntro />

      {/* 4. Editorial Two-Column About Section */}
      <AboutSection onOpenAura={() => setAuraOpen(true)} />

      {/* 5. Continuous Horizontal Technology Marquee */}
      <TechMarquee />

      {/* 6. Skills & Capabilities Section */}
      <SkillsSection />

      {/* 7. Experience & Educational Trajectory */}
      <ExperienceJourney />

      {/* 8. Verified Certificates & Credentials */}
      <CertificatesSection />

      {/* 9. Contact Section — Cinematic Ending (Gigantic ARIF. typography) */}
      <ContactSection onOpenAura={() => setAuraOpen(true)} />

      {/* Floating Interactive Elements */}
      <FloatingAuraBadge onOpen={() => setAuraOpen(true)} />
      <SoundAmbienceToggle />

      {/* Interactive AURA Portfolio Assistant Modal */}
      <AuraAssistantModal isOpen={auraOpen} onClose={() => setAuraOpen(false)} />
    </main>
  );
}
