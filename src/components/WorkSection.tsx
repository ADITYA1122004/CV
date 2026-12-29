"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Reveal } from "@/components/Reveal";
import { SegmentedRadio } from "@/components/SegmentedRadio";
import { SpotlightCard } from "@/components/SpotlightCard";

const CATEGORIES: Array<{ value: "All" | ProjectCategory; label: string }> = [
  { value: "All", label: "All" },
  { value: "Full-Stack", label: "Full-Stack" },
  { value: "AI / ML", label: "AI / ML" },
];

export function WorkSection() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    category === "All"
      ? PROJECTS.filter((p) => p.featured)
      : PROJECTS.filter((p) => p.category === category);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] sm:text-5xl">
              Selected work
            </h2>
            <p className="text-base leading-relaxed">
              <span className="font-medium text-[#171717]">
                Real products and applied ML pipelines.
              </span>{" "}
              <span className="text-[var(--fg-muted)]">
                Switch categories using the filter or open any card for full
                architecture details.
              </span>
            </p>
          </div>

          <SegmentedRadio
            name="home-work-category"
            options={CATEGORIES}
            value={category}
            onChange={setCategory}
            ariaLabel="Filter projects by category"
            className="shrink-0"
          />
        </div>
      </Reveal>

      {/* 2-column dark-scrimmed portrait featured cards with 3D tilt + glare */}
      <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -10 }}
              transition={{
                layout: { type: "spring", stiffness: 280, damping: 28 },
                opacity: { duration: 0.28 },
                y: { duration: 0.36, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
              }}
              className="h-full"
            >
              <SpotlightCard tiltMax={3.5}>
                <Link
                  href={`/work/${project.slug}`}
                  className="spatial-dark-card group flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-4 text-white transition-shadow duration-300 hover:shadow-[0_32px_65px_-22px_rgba(23,23,23,0.48)] sm:p-5"
                >
                  {/* Inset sharp-rounded visual preview frame */}
                  <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0c0e]">
                    <ProjectPreview
                      variant={project.preview}
                      className="h-60 border-b-0 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[268px]"
                    />
                  </div>

                  {/* Bottom-aligned white metadata & summary */}
                  <div className="mt-6 flex flex-1 flex-col justify-between px-1 pb-1">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-white/55">
                        <span>
                          {project.category} · {project.year}
                        </span>
                        {project.status && (
                          <span
                            className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                              project.status === "Completed"
                                ? "bg-emerald-400/15 text-emerald-300"
                                : "bg-amber-300/15 text-amber-200"
                            }`}
                          >
                            {project.status}
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-3">
                        <h3 className="text-2xl leading-tight font-semibold tracking-[-0.025em] text-white">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-white/68">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-white/80 transition-colors group-hover:bg-white/[0.12]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal>
        <div className="mt-8 flex justify-end">
          <Link
            href="/work"
            className="hud-pill inline-flex items-center gap-2 rounded-full px-4.5 py-2 text-xs font-medium text-[#171717] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]"
          >
            Open full directory
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
