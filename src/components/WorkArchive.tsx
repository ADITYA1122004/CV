"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, LayoutGrid, List, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SegmentedRadio } from "@/components/SegmentedRadio";
import { SpotlightCard } from "@/components/SpotlightCard";

const CATEGORIES: Array<{ value: "All" | ProjectCategory; label: string }> = [
  { value: "All", label: "All" },
  { value: "Full-Stack", label: "Full-Stack" },
  { value: "AI / ML", label: "AI / ML" },
];

export function WorkArchive() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat = category === "All" || project.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  return (
    <div>
      {/* Crisp white rounded toolbar */}
      <div className="flex flex-col gap-4 rounded-[20px] border border-black/[0.06] bg-white/88 p-4 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.16)] backdrop-blur-sm md:flex-row md:items-center md:justify-between">
        <SegmentedRadio
          name="archive-work-category"
          options={CATEGORIES}
          value={category}
          onChange={setCategory}
          ariaLabel="Filter archive projects by category"
          className="shrink-0"
        />

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#171717]/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or tech..."
              aria-label="Filter projects"
              className="w-full rounded-lg border border-black/[0.08] bg-[#f5f3ee] py-2 pr-3 pl-9 text-xs text-[#171717] placeholder:text-[#171717]/40 focus:border-[#171717] focus:bg-white focus:outline-none"
            />
          </div>

          <div
            className="inline-flex rounded-lg border border-black/[0.08] bg-[#f5f3ee] p-0.5"
            role="group"
            aria-label="Toggle layout view"
          >
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                view === "grid"
                  ? "bg-white text-[#171717] shadow-sm"
                  : "text-[#171717]/45 hover:text-[#171717]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={`cursor-pointer rounded-md p-1.5 transition-colors ${
                view === "list"
                  ? "bg-white text-[#171717] shadow-sm"
                  : "text-[#171717]/45 hover:text-[#171717]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-[var(--fg-muted)]">
            No projects matched your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-3 cursor-pointer font-mono text-xs font-medium text-[#171717] underline"
          >
            Reset filters
          </button>
        </div>
      ) : view === "grid" ? (
        <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  layout: { type: "spring", stiffness: 280, damping: 28 },
                  duration: 0.3,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <SpotlightCard tiltMax={3.5}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="spatial-dark-card group flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-4 text-white transition-shadow duration-300 hover:shadow-[0_32px_65px_-22px_rgba(23,23,23,0.48)] sm:p-5"
                  >
                    <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0c0e]">
                      <ProjectPreview
                        variant={project.preview}
                        className="h-60 border-b-0 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[268px]"
                      />
                    </div>
                    <div className="mt-6 flex flex-1 flex-col justify-between px-1 pb-1">
                      <div>
                        <div className="flex items-center justify-between font-mono text-[11px] text-white/55">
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
                          <h2 className="text-2xl leading-tight font-semibold tracking-[-0.025em] text-white">
                            {project.title}
                          </h2>
                          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/55 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-white/68">
                          {project.tagline}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-white/80"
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
      ) : (
        <div className="mt-8 overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 shadow-[0_14px_34px_-22px_rgba(23,23,23,0.16)]">
          <div className="divide-y divide-black/[0.07]">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group grid grid-cols-1 gap-3 px-6 py-5 transition-colors hover:bg-black/[0.02] sm:grid-cols-[56px_1.1fr_1.4fr_auto] sm:items-center sm:gap-6"
              >
                <span className="font-mono text-xs text-[#171717]/40 tabular-nums">
                  {project.index}
                </span>
                <div>
                  <div className="text-base font-semibold text-[#171717]">
                    {project.title}
                  </div>
                  <div className="font-mono text-[11px] text-[#171717]/50">
                    {project.category} · {project.year}
                  </div>
                </div>
                <p className="text-sm text-[var(--fg-muted)]">{project.tagline}</p>
                <ArrowUpRight className="hidden h-4 w-4 text-[#171717]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717] sm:block" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
