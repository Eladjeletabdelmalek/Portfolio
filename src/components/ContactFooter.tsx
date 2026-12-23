"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Check,
  Copy,
  Mail,
  Phone,
  Trophy,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setYear(new Date().getFullYear());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older clipboard environments
      const area = document.createElement("textarea");
      area.value = PROFILE.email;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const links = [
    {
      label: "GitHub",
      handle: "Eladjeletabdelmalek",
      href: PROFILE.links.github,
      icon: GitHubIcon,
    },
    {
      label: "Kaggle",
      handle: "abdelmalekeladjelet",
      href: PROFILE.links.kaggle,
      icon: Trophy,
    },
    {
      label: "DataCamp",
      handle: "eladjeletabdelmalek",
      href: PROFILE.links.datacamp,
      icon: BarChart3,
    },
    {
      label: "LinkedIn",
      handle: "abdelmalek-eladjelet",
      href: PROFILE.links.linkedin,
      icon: LinkedInIcon,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.08] px-4 pb-12 pt-24 sm:px-6 lg:px-8"
    >
      {/* Ambient bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[380px] bg-[radial-gradient(60%_70%_at_50%_100%,rgba(0,240,255,0.12),rgba(99,102,241,0.08)_45%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/[0.1] bg-white/[0.03] p-8 text-center backdrop-blur-xl sm:p-12 lg:p-16"
        >
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3.5 py-1.5 font-mono text-[11px] text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            {PROFILE.availability}
          </div>

          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-5xl">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#818CF8] bg-clip-text text-transparent">
              high-impact
            </span>{" "}
            together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#A1A1AA]">
            Open to AI/ML engineering roles, graduate research collaborations,
            multimodal LLM projects, and competitive datathon teams.
          </p>

          {/* Copy Email + Mailto + Phone */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              onClick={handleCopyEmail}
              ariaLabel="Copy email address"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#00F0FF] px-6 py-3.5 font-mono text-xs font-semibold text-[#050507] shadow-[0_0_28px_rgba(0,240,255,0.35)] transition-all hover:bg-[#33F4FF] sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Email Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {PROFILE.email}
                </>
              )}
            </MagneticButton>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-[#00F0FF]/45 hover:bg-white/[0.08]"
            >
              <Mail className="h-4 w-4 text-[#00F0FF]" />
              Send Email
            </a>

            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.025] px-5 py-3.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-[#00F0FF]/40 hover:text-[#F4F4F5]"
            >
              <Phone className="h-3.5 w-3.5 text-[#818CF8]" />
              {PROFILE.phone}
            </a>
          </div>

          {/* Profile Link Cards */}
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#07070C]/65 px-4 py-3.5 text-left transition-all hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#00F0FF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-medium text-[#F4F4F5]">
                        {item.label}
                      </div>
                      <div className="font-mono text-[10px] text-[#A1A1AA]">
                        {item.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00F0FF]" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Legal / Status Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#A1A1AA] sm:flex-row">
          <div>
            &copy; {year} {PROFILE.name}. Built with Next.js,
            Tailwind CSS &amp; Framer Motion.
          </div>
          <div className="flex items-center gap-3">
            <span>{PROFILE.location}</span>
            <span className="text-white/25">&bull;</span>
            <a
              href="#top"
              className="text-[#00F0FF] transition-colors hover:underline"
            >
              Back to top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
