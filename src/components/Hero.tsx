"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Terminal,
  Trophy,
  BarChart3,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  // Subtle starfield + satellite pass canvas (homage to original HTML portfolio)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let rafId = 0;
    let stars: { x: number; y: number; r: number; a: number; tint: string }[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.round((W * H) / 7200));
      stars = Array.from({ length: count }, () => {
        const roll = Math.random();
        const tint =
          roll > 0.88 ? "#00F0FF" : roll > 0.78 ? "#818CF8" : "#FFFFFF";
        return {
          x: Math.random() * W,
          y: Math.random() * H * 0.9,
          r: Math.random() * 1.15 + 0.25,
          a: Math.random() * 0.55 + 0.2,
          tint,
        };
      });
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = calm
          ? s.a
          : s.a * (0.75 + 0.25 * Math.sin(t * 0.0015 + i * 1.7));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!calm) {
        const p = ((t / 1000) % 13) / 8.5;
        if (p < 1) {
          const px = -50 + p * (W + 100);
          const py = H * 0.14 + p * H * 0.22;
          const grad = ctx.createLinearGradient(px - 150, py - 42, px, py);
          grad.addColorStop(0, "rgba(0, 240, 255, 0)");
          grad.addColorStop(0.7, "rgba(99, 102, 241, 0.45)");
          grad.addColorStop(1, "rgba(0, 240, 255, 0.95)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(px - 150, py - 42);
          ctx.lineTo(px, py);
          ctx.stroke();
          ctx.fillStyle = "#E0FBFF";
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const socialLinks = [
    { label: "GitHub", href: PROFILE.links.github, icon: GitHubIcon },
    { label: "Kaggle", href: PROFILE.links.kaggle, icon: Trophy },
    { label: "DataCamp", href: PROFILE.links.datacamp, icon: BarChart3 },
    { label: "LinkedIn", href: PROFILE.links.linkedin, icon: LinkedInIcon },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pb-14 pt-24 sm:px-6 lg:px-8"
    >
      {/* Ambient Canvas & Radial Glows */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_0%,rgba(0,240,255,0.14),transparent_65%),radial-gradient(45%_45%_at_80%_65%,rgba(99,102,241,0.14),transparent_70%),radial-gradient(40%_35%_at_18%_75%,rgba(0,240,255,0.08),transparent_70%)]"
      />
      {/* Horizon arc glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[340px] w-[140%] -translate-x-1/2 rounded-[100%] border-t border-[#00F0FF]/25 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(0,240,255,0.12),rgba(99,102,241,0.05)_40%,transparent_75%)] blur-[2px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Terminal accent pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-[#A1A1AA] backdrop-blur-md"
        >
          <Terminal className="h-3.5 w-3.5 text-[#00F0FF]" />
          <span className="text-[#00F0FF]">~/blida-1</span>
          <span className="text-white/25">/</span>
          <span>Data Science &amp; AI Engineering &middot; Class of 2027</span>
        </motion.div>

        {/* Name with animated gradient shimmer */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl lg:text-[5.25rem] lg:leading-[1.03]"
        >
          <span className="block text-[#F4F4F5]">Abdelmalek</span>
          <span className="hero-shimmer block bg-gradient-to-r from-[#F4F4F5] via-[#00F0FF] to-[#818CF8] bg-[length:220%_auto] bg-clip-text text-transparent">
            Eladjelet
          </span>
        </motion.h1>

        {/* Rotating Role Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 flex h-10 items-center overflow-hidden sm:h-11"
        >
          <span className="mr-3 font-mono text-sm text-[#00F0FF] sm:text-base">
            &gt;
          </span>
          <AnimatePresence mode="wait">
            <motion.p
              key={PROFILE.roles[roleIndex]}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-lg font-medium tracking-tight text-[#E4E4E7] sm:text-2xl"
            >
              {PROFILE.roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Concise tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
        >
          {PROFILE.tagline} Building multimodal medical imaging agents,
          multilingual voice RAG systems, and computer vision pipelines — backed
          by competitive datathons and hands-on engineering leadership.
        </motion.p>

        {/* CTAs + Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[#00F0FF] px-6 py-3 text-sm font-semibold text-[#050507] shadow-[0_0_28px_rgba(0,240,255,0.35)] transition-all hover:bg-[#33F4FF] hover:shadow-[0_0_40px_rgba(0,240,255,0.55)]"
          >
            Explore Projects
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-3 text-sm font-medium text-[#F4F4F5] backdrop-blur-md transition-all hover:border-[#00F0FF]/50 hover:bg-white/[0.08]"
          >
            Get in Touch
          </MagneticButton>

          <div className="flex flex-wrap items-center gap-2 pt-1 sm:ml-2 sm:pt-0">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.045] px-3 py-2 font-mono text-xs text-[#E4E4E7] transition-all hover:border-[#00F0FF]/45 hover:bg-[#00F0FF]/[0.1] hover:text-[#FFFFFF]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#00F0FF]" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-[#A1A1AA] transition-colors hover:text-[#00F0FF] sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
