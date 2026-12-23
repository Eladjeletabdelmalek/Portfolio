"use client";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BentoGrid } from "@/components/BentoGrid";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { TechMarquee } from "@/components/TechMarquee";
import { Certifications } from "@/components/Certifications";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050507] text-[#F4F4F5]">
        {/* Persistent animated radial grid/dot background */}
        <div
          aria-hidden="true"
          className="tech-grid-bg animate-grid-drift pointer-events-none fixed inset-0 z-0"
        />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <BentoGrid />
            <Projects />
            <Experience />
            <TechMarquee />
            <Certifications />
          </main>
          <ContactFooter />
        </div>
      </div>
    </MotionConfig>
  );
}
