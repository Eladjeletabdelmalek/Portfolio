"use client";

import React from "react";
import { motion } from "framer-motion";
import { TECH_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "./SpotlightCard";

function MarqueeRow({
  items,
  direction = "left",
  accent = "cyan",
}: {
  items: string[];
  direction?: "left" | "right";
  accent?: "cyan" | "indigo";
}) {
  const repeated = [...items, ...items];
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="group relative flex overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 items-center gap-3 pr-3 ${animationClass} group-hover:[animation-play-state:paused]`}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#E4E4E7] backdrop-blur-md transition-colors duration-200 ${
              accent === "cyan"
                ? "hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/[0.08] hover:text-[#00F0FF]"
                : "hover:border-[#6366F1]/50 hover:bg-[#6366F1]/[0.12] hover:text-[#C7D2FE]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                accent === "cyan" ? "bg-[#00F0FF]/80" : "bg-[#818CF8]/85"
              }`}
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  const aiRow = TECH_GROUPS[0].items;
  const backendAndToolsRow = [...TECH_GROUPS[1].items, ...TECH_GROUPS[2].items];

  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Full-spectrum ML & engineering stack."
          description="Grouped across AI/ML research, backend & mobile systems, and data/cloud tooling. Hover any marquee track to pause."
        />

        {/* Grouped Static Summary Chips */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TECH_GROUPS.map((group, idx) => (
            <motion.div
              key={group.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-md"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#00F0FF]">
                  {group.name}
                </h3>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  {group.items.length} tools
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[10px] text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dual-Row Infinite Marquee */}
      <div className="mt-12 space-y-3">
        <MarqueeRow items={aiRow} direction="left" accent="cyan" />
        <MarqueeRow items={backendAndToolsRow} direction="right" accent="indigo" />
      </div>
    </section>
  );
}
