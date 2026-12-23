"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [active, setActive] = useState<string>("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-5">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary navigation"
        className={`flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 sm:px-4 ${
          scrolled
            ? "border-white/[0.12] bg-[#09090D]/85 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "border-white/[0.08] bg-white/[0.03]"
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-[#00F0FF]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#00F0FF]/40 bg-[#00F0FF]/10 font-mono text-[11px] font-bold text-[#00F0FF] shadow-[0_0_14px_rgba(0,240,255,0.25)]">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.shortBrand}</span>
        </a>

        {/* Desktop Nav Pills */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative block rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#F4F4F5]"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#00F0FF]/30 bg-gradient-to-r from-[#00F0FF]/15 to-[#6366F1]/15 shadow-[0_0_18px_rgba(0,240,255,0.18)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Availability Badge + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-3 py-1.5 font-mono text-[11px] text-emerald-300 transition-colors hover:border-emerald-300/50 hover:bg-emerald-400/[0.14] md:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="xl:hidden">Open to Opportunities</span>
            <span className="hidden xl:inline">{PROFILE.availability}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#F4F4F5] transition-colors hover:border-[#00F0FF]/40 hover:text-[#00F0FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[72px] z-40 rounded-2xl border border-white/[0.12] bg-[#09090E]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl lg:hidden"
          >
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-2 font-mono text-[11px] text-emerald-300">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        setActive(item.id);
                        setMobileOpen(false);
                      }}
                      className={`block rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]"
                          : "border-white/[0.06] bg-white/[0.02] text-[#A1A1AA] hover:border-white/[0.16] hover:text-[#F4F4F5]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
