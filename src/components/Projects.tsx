"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SectionHeading, SpotlightCard } from "./SpotlightCard";

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/[0.14] bg-[#0A0A10]/95 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Top accent hairline */}
            <div
              className={`h-[2px] w-full ${
                project.accent === "cyan"
                  ? "bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent"
                  : "bg-gradient-to-r from-transparent via-[#6366F1] to-transparent"
              }`}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5 sm:px-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#00F0FF]">
                    {project.category}
                  </span>
                  {project.badge && (
                    <span className="rounded-full border border-[#6366F1]/35 bg-[#6366F1]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#C7D2FE]">
                      {project.badge}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
                  {project.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-[#00F0FF]/40 hover:text-[#F4F4F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {/* Metrics Row */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#00F0FF]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F5]">
                  <Activity className="h-3.5 w-3.5 text-[#00F0FF]" />
                  Problem Statement
                </h4>
                <p className="mt-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.problem}
                </p>
              </div>

              {/* Architecture Pipeline */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F5]">
                  <Layers className="h-3.5 w-3.5 text-[#818CF8]" />
                  Architecture Pipeline
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {project.pipeline.map((node) => (
                    <div
                      key={node.step}
                      className="relative rounded-xl border border-white/[0.08] bg-[#07070C]/80 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#00F0FF]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#00F0FF]">
                          {node.step}
                        </span>
                        <span className="text-xs font-semibold text-[#F4F4F5]">
                          {node.title}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Results / Highlights */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F5]">
                  <Sparkles className="h-3.5 w-3.5 text-[#00F0FF]" />
                  Metrics &amp; Results
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F0FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F4F4F5]">
                  <Cpu className="h-3.5 w-3.5 text-[#818CF8]" />
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#E4E4E7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-white/[0.02] px-6 py-4 sm:px-8">
              <span className="font-mono text-[11px] text-[#A1A1AA]">
                Press <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-[#E4E4E7]">ESC</kbd> to close
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/[0.12] px-4 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:bg-white/[0.06]"
                >
                  Close
                </button>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#050507] transition-colors hover:bg-[#33F4FF]"
                  >
                    View Profile / Repo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <SectionHeading
            eyebrow="Selected Engineering Work"
            title="Systems built from papers to production."
            description="Click any project card to inspect its problem statement, architecture pipeline, tech stack, and verified evaluation metrics."
          />

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex shrink-0 flex-wrap gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-1.5 backdrop-blur-md xl:flex-nowrap"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? "text-[#050507]"
                      : "text-[#A1A1AA] hover:text-[#F4F4F5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -10 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  spotlightColor={
                    project.accent === "cyan"
                      ? "rgba(0, 240, 255, 0.13)"
                      : "rgba(99, 102, 241, 0.15)"
                  }
                  borderGlowColor={
                    project.accent === "cyan"
                      ? "rgba(0, 240, 255, 0.45)"
                      : "rgba(99, 102, 241, 0.5)"
                  }
                  className="flex h-full cursor-pointer flex-col justify-between p-6 sm:p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            project.accent === "cyan"
                              ? "border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]"
                              : "border-[#6366F1]/40 bg-[#6366F1]/15 text-[#C7D2FE]"
                          }`}
                        >
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-semibold leading-snug text-[#F4F4F5] transition-colors group-hover:text-[#00F0FF]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#818CF8]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8]">
                      {project.summary}
                    </p>

                    {/* Pipeline preview steps */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {project.pipeline.map((node, stepIdx) => (
                        <React.Fragment key={node.step}>
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[10px] text-[#E4E4E7]">
                            <span className="text-[#00F0FF]">{node.step}</span>
                            <span>{node.title}</span>
                          </span>
                          {stepIdx < project.pipeline.length - 1 && (
                            <span className="font-mono text-[10px] text-white/25">
                              &rarr;
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Key highlights directly visible on card */}
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#A1A1AA]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    {/* Full metrics grid */}
                    <div
                      className={`mb-4 grid grid-cols-2 gap-2 ${
                        project.metrics.length >= 4
                          ? "sm:grid-cols-4"
                          : "sm:grid-cols-3"
                      }`}
                    >
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/[0.06] bg-[#07070C]/70 px-2.5 py-2"
                        >
                          <div className="font-mono text-[9px] uppercase tracking-wider text-[#A1A1AA]">
                            {m.label}
                          </div>
                          <div className="mt-0.5 font-mono text-xs font-semibold text-[#F4F4F5]">
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.09] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#D4D4D8]"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 5 && (
                          <span className="rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                            +{project.techStack.length - 5}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-[#00F0FF]">
                        Full Details
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Additional projects footer strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4"
        >
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            Also Built:
          </span>
          {ADDITIONAL_PROJECTS.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#D4D4D8]"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
