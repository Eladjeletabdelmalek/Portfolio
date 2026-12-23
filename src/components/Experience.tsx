"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./SpotlightCard";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience & Impact"
          title="Industry delivery, mentorship, and teams."
          description="From shipping multilingual voice AI at Djezzy to leading 30+ student builders at ITC Club Blida and contributing at Cambridge Brainex."
        />

        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[15px]"
          />
          {/* Scroll-linked glowing progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#00F0FF] via-[#6366F1] to-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.65)] sm:left-[15px]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -12, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#00F0FF]/50 bg-[#050507] shadow-[0_0_18px_rgba(0,240,255,0.45)] sm:-left-12 sm:h-8 sm:w-8"
                >
                  <span className="h-2 w-2 rounded-full bg-[#00F0FF] sm:h-2.5 sm:w-2.5" />
                </span>

                <SpotlightCard
                  spotlightColor={
                    idx % 2 === 0
                      ? "rgba(0, 240, 255, 0.11)"
                      : "rgba(99, 102, 241, 0.13)"
                  }
                  borderGlowColor={
                    idx % 2 === 0
                      ? "rgba(0, 240, 255, 0.4)"
                      : "rgba(99, 102, 241, 0.45)"
                  }
                  className="p-6 sm:p-7"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#00F0FF]">
                          <Briefcase className="h-3 w-3" />
                          {exp.type}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[#A1A1AA]">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-semibold text-[#F4F4F5]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#818CF8]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#D4D4D8]">
                      <Calendar className="h-3.5 w-3.5 text-[#00F0FF]" />
                      {exp.period}
                    </div>
                  </div>

                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
