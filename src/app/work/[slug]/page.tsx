import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SlideButton } from "@/components/SlideButton";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="mx-auto max-w-4xl px-5 pt-28 pb-28 sm:px-8 sm:pt-32">
      {/* Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--fg-subtle)]">
          <span className="font-medium text-[#171717]">
            {project.index} / {project.category}
          </span>
          <span>·</span>
          <span className="tabular-nums">{project.year}</span>
          <span>·</span>
          <span>{project.duration}</span>
        </div>

        <h1 className="text-4xl leading-[1.04] font-bold tracking-[-0.04em] text-[#171717] sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-[var(--fg-muted)]">
          {project.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <SlideButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live demo
              <ArrowUpRight className="h-4 w-4" />
            </SlideButton>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="hud-pill inline-flex h-[50px] items-center gap-2 rounded-[15px] px-5 text-sm font-medium text-[#171717] transition-transform hover:scale-[1.02]"
            >
              <Github className="h-4 w-4" />
              Source code
            </a>
          )}
        </div>
      </header>

      {/* Dark inset preview frame */}
      <div className="spatial-dark-card mt-10 overflow-hidden rounded-[22px] p-4 sm:p-5">
        <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0c0e]">
          <ProjectPreview
            variant={project.preview}
            className="h-64 border-b-0 sm:h-80"
          />
        </div>
      </div>

      {/* Metrics bento bar */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[18px] border border-black/[0.06] bg-white/90 p-5 shadow-[0_10px_24px_-18px_rgba(23,23,23,0.16)]"
          >
            <div className="text-lg font-bold tracking-tight text-[#171717] tabular-nums">
              {metric.value}
            </div>
            <div className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
              {metric.label}
            </div>
          </div>
        ))}
        <div className="rounded-[18px] border border-black/[0.06] bg-white/90 p-5 shadow-[0_10px_24px_-18px_rgba(23,23,23,0.16)]">
          <div className="text-sm font-semibold text-[#171717]">
            {project.role}
          </div>
          <div className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
            Role
          </div>
        </div>
      </div>

      {/* Case study white card body */}
      <div className="mt-6 space-y-10 rounded-[22px] border border-black/[0.06] bg-white/92 p-7 shadow-[0_16px_38px_-24px_rgba(23,23,23,0.18)] sm:p-10">
        <section className="space-y-3">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
            The Problem
          </h2>
          <p className="text-base leading-relaxed text-[#171717]/80">
            {project.problem}
          </p>
        </section>

        <section className="space-y-4 border-t border-black/[0.07] pt-8">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
            Architecture
          </h2>
          <ul className="space-y-3 text-base leading-relaxed text-[#171717]/80">
            {project.architecture.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4 border-t border-black/[0.07] pt-8">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
            Key Decisions
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.decisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-2xl border border-black/[0.06] bg-[#f7f5f0] p-5"
              >
                <h3 className="text-sm font-semibold text-[#171717]">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 border-t border-black/[0.07] pt-8">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
            Outcomes
          </h2>
          <ul className="space-y-3 text-base leading-relaxed text-[#171717]/80">
            {project.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 border-t border-black/[0.07] pt-8">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
            Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#f2efe8] px-3 py-1.5 font-mono text-xs text-[#171717]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Previous / Next navigation */}
      {PROJECTS.length > 1 && (
        <nav
          className={`mt-8 grid grid-cols-1 gap-4 ${
            PROJECTS.length > 2 ? "sm:grid-cols-2" : ""
          }`}
          aria-label="Project navigation"
        >
          {PROJECTS.length > 2 && (
            <Link
              href={`/work/${prevProject.slug}`}
              className="rounded-[20px] border border-black/[0.06] bg-white/90 p-5 shadow-sm transition-colors hover:bg-white"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
                <ArrowLeft className="h-3 w-3" />
                Previous
              </span>
              <div className="mt-1.5 text-base font-semibold text-[#171717]">
                {prevProject.title}
              </div>
            </Link>
          )}

          <Link
            href={`/work/${nextProject.slug}`}
            className={`rounded-[20px] border border-black/[0.06] bg-white/90 p-5 shadow-sm transition-colors hover:bg-white ${
              PROJECTS.length > 2 ? "text-right" : ""
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
              Next project
              <ArrowRight className="h-3 w-3" />
            </span>
            <div className="mt-1.5 text-base font-semibold text-[#171717]">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      )}

      {/* Floating bottom-center Back button (Carnevale spatial HUD signature) */}
      <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 sm:bottom-6">
        <Link
          href="/work"
          className="hud-pill inline-flex h-11 items-center rounded-2xl px-6 text-sm font-medium text-[#171717] transition-transform hover:scale-[1.03]"
        >
          Back
        </Link>
      </div>
    </article>
  );
}
