"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, BookOpen } from "lucide-react";
import {
  CERTIFICATIONS,
  KAGGLE_CERTIFICATIONS,
  PROFILE,
} from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./SpotlightCard";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Credentials & Verification"
          title="Verified foundations & continuous learning."
          description="Industry-recognized certifications across machine learning, data literacy, Python engineering, language proficiency, and 8 Kaggle Learn tracks."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard
                spotlightColor={
                  cert.accent === "cyan"
                    ? "rgba(0, 240, 255, 0.11)"
                    : "rgba(99, 102, 241, 0.13)"
                }
                borderGlowColor={
                  cert.accent === "cyan"
                    ? "rgba(0, 240, 255, 0.4)"
                    : "rgba(99, 102, 241, 0.45)"
                }
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        cert.accent === "cyan"
                          ? "border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]"
                          : "border-[#6366F1]/35 bg-[#6366F1]/15 text-[#C7D2FE]"
                      }`}
                    >
                      <BadgeCheck className="h-3 w-3" />
                      {cert.credentialBadge}
                    </span>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-[#F4F4F5]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#818CF8]">
                    {cert.issuer}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {cert.detail}
                  </p>
                </div>

                {cert.verifyUrl && (
                  <div className="mt-5 border-t border-white/[0.07] pt-3.5">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00F0FF] transition-colors hover:text-[#33F4FF]"
                    >
                      Verify Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* 8 Kaggle Learn Certifications Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-4"
        >
          <SpotlightCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#F4F4F5]">
                    8 Kaggle Learn Micro-Certifications
                  </h3>
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    Applied ML, Feature Engineering, Explainability &amp; Computer Vision
                  </p>
                </div>
              </div>
              <a
                href={PROFILE.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#E4E4E7] transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                View Kaggle Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {KAGGLE_CERTIFICATIONS.map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-xs text-[#D4D4D8]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00F0FF]" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
