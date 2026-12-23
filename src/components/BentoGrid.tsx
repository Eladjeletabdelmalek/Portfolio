"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  GraduationCap,
  Languages,
  MapPin,
  Trophy,
  Zap,
} from "lucide-react";
import {
  COMPETITIONS,
  CORE_FOCUS_AREAS,
  LOCAL_AI_LAB,
  PROFILE,
} from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./SpotlightCard";

function LiveBlidaClock() {
  const [timeStr, setTimeStr] = useState<string>("--:--:--");
  const [dateStr, setDateStr] = useState<string>("Africa/Algiers");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now)
      );
      setDateStr(
        new Intl.DateTimeFormat("en-US", {
          timeZone: PROFILE.timezone,
          weekday: "short",
          month: "short",
          day: "numeric",
        }).format(now)
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div className="font-mono text-3xl font-semibold tracking-tight tabular-nums text-[#F4F4F5] sm:text-4xl">
        {timeStr}
      </div>
      <div className="mt-1 flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
        <span>{dateStr}</span>
        <span className="text-white/25">&bull;</span>
        <span className="text-[#00F0FF]">{PROFILE.utcLabel}</span>
      </div>
    </div>
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function BentoGrid() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="System Overview"
          title="Research rigor meets shipping velocity."
          description={PROFILE.bio}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* Card 1: Live Blida Clock */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            className="md:col-span-3 lg:col-span-4"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#00F0FF]" />
                  Live Node
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.07] px-2.5 py-0.5 font-mono text-[10px] text-[#00F0FF]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00F0FF]" />
                  ONLINE
                </span>
              </div>

              <div className="my-7">
                <LiveBlidaClock />
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                <div>
                  <div className="text-sm font-medium text-[#F4F4F5]">
                    {PROFILE.location}
                  </div>
                  <div className="font-mono text-[11px] text-[#A1A1AA]">
                    {PROFILE.coordinates}
                  </div>
                </div>
                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]">
                  DZ
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Education & Core Specializations */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            className="md:col-span-3 lg:col-span-8"
          >
            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.14)"
              borderGlowColor="rgba(99, 102, 241, 0.45)"
              className="flex h-full flex-col justify-between p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#818CF8]">
                    <GraduationCap className="h-4 w-4" />
                    Education &amp; Focus
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-[#F4F4F5] sm:text-2xl">
                    {PROFILE.education.university}
                  </h3>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {PROFILE.education.degree} &middot;{" "}
                    <span className="font-mono text-[#F4F4F5]">
                      Expected {PROFILE.education.graduationYear}
                    </span>
                  </p>
                </div>
                <span className="rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-3 py-1 font-mono text-[11px] text-[#C7D2FE]">
                  {PROFILE.education.year}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {CORE_FOCUS_AREAS.map((area) => (
                  <div
                    key={area.title}
                    className="flex flex-col rounded-xl border border-white/[0.07] bg-[#07070B]/70 p-3.5 transition-colors hover:border-[#6366F1]/35"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#00F0FF]">
                      {area.tag}
                    </span>
                    <div className="mt-1.5 text-sm font-semibold text-[#F4F4F5]">
                      {area.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Competitions & Leadership */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            className="md:col-span-6 lg:col-span-7"
          >
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00F0FF]">
                  <Trophy className="h-3.5 w-3.5" />
                  Competitions &amp; Leadership
                </span>
                <span className="font-mono text-[10px] text-[#A1A1AA]">
                  Podiums &amp; Hackathons
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COMPETITIONS.map((item) => (
                  <div
                    key={item.title}
                    className="group/item rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/[0.04]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-semibold text-[#F4F4F5]">
                        {item.title}
                      </h4>
                      <span className="shrink-0 font-mono text-[10px] text-[#A1A1AA]">
                        {item.date}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-medium text-[#00F0FF]">
                        {item.result}
                      </span>
                      {item.metric && (
                        <span className="rounded bg-[#6366F1]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#C7D2FE]">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 4: Local AI Lab + Languages */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            className="flex flex-col gap-4 md:col-span-6 lg:col-span-5"
          >
            <SpotlightCard
              spotlightColor="rgba(0, 240, 255, 0.13)"
              borderGlowColor="rgba(0, 240, 255, 0.42)"
              className="flex-1 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00F0FF]">
                  <Cpu className="h-3.5 w-3.5" />
                  {LOCAL_AI_LAB.title}
                </span>
                <Zap className="h-3.5 w-3.5 text-[#818CF8]" />
              </div>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                {LOCAL_AI_LAB.subtitle}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {LOCAL_AI_LAB.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/[0.07] bg-[#07070B]/70 p-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {spec.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#F4F4F5]">
                      {spec.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#00F0FF]/85">
                      {spec.meta}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.12)"
              borderGlowColor="rgba(99, 102, 241, 0.4)"
              className="p-5"
            >
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#818CF8]">
                <Languages className="h-3.5 w-3.5" />
                Spoken Languages
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-2">
                {PROFILE.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2"
                  >
                    <div className="text-xs font-semibold text-[#F4F4F5]">
                      {lang.name}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] leading-tight text-[#A1A1AA]">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
