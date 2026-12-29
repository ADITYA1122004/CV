import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  PRINCIPLES,
  SETUP_SPECS,
  SITE_CONFIG,
} from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_CONFIG.name}, ${SITE_CONFIG.role} — education, internships, principles, and stack.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      {/* Intro */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <h1 className="text-4xl leading-[1.04] font-bold tracking-[-0.04em] text-[#171717] sm:text-5xl">
            About {SITE_CONFIG.name}
          </h1>
          <p className="text-lg leading-relaxed sm:text-xl">
            <span className="font-medium text-[#171717]">
              {SITE_CONFIG.aboutParagraphs[0]}
            </span>{" "}
            <span className="text-[var(--fg-muted)]">
              {SITE_CONFIG.aboutParagraphs[1]}
            </span>
          </p>
          <p className="text-base leading-relaxed text-[var(--fg-muted)]">
            {SITE_CONFIG.aboutParagraphs[2]}
          </p>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-[22px] border border-black/[0.06] bg-white/92 p-6 shadow-[0_14px_34px_-22px_rgba(23,23,23,0.16)]">
            <div className="font-mono text-[11px] tracking-wider text-[var(--fg-subtle)] uppercase">
              Snapshot
            </div>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  Name
                </dt>
                <dd className="mt-0.5 font-semibold text-[#171717]">
                  {SITE_CONFIG.name}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  Education
                </dt>
                <dd className="mt-0.5 text-[#171717]/80">
                  B.Tech AI &amp; Data Science · CGPA {EDUCATION.scoreValue}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  Email
                </dt>
                <dd className="mt-1">
                  <CopyEmailButton variant="inline" />
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--fg-subtle)]">
                  Elsewhere
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-3 text-xs font-medium">
                  {SITE_CONFIG.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#171717]/75 transition-colors hover:text-[#171717]"
                    >
                      {s.label.split(" ")[0]}
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Education card */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-6 rounded-[22px] border border-black/[0.06] bg-white/92 p-7 shadow-[0_14px_34px_-22px_rgba(23,23,23,0.16)] sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3e8cc] text-[#171717]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[#171717]">
                {EDUCATION.degree}
              </h2>
              <p className="mt-0.5 text-sm text-[var(--fg-muted)]">
                {EDUCATION.field}
              </p>
            </div>
          </div>
          <span className="inline-flex w-fit rounded-full bg-[#171717] px-4 py-1.5 font-mono text-sm font-semibold text-white tabular-nums">
            {EDUCATION.scoreLabel} {EDUCATION.scoreValue}
          </span>
        </div>
      </section>

      {/* Experience ledger */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#171717]">
          Experience
        </h2>
        <div className="mt-5 overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 shadow-[0_14px_34px_-22px_rgba(23,23,23,0.16)]">
          <div className="divide-y divide-black/[0.07]">
            {EXPERIENCE.map((item) => (
              <div
                key={item.company}
                className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:p-7"
              >
                <div className="sm:col-span-3">
                  <div className="font-mono text-xs text-[#171717] tabular-nums">
                    {item.period}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[var(--fg-subtle)]">
                    {item.duration}
                  </div>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-base font-semibold text-[#171717]">
                    {item.role}{" "}
                    <span className="font-normal text-[var(--fg-muted)]">
                      · {item.company}
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-[#171717]/80">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#171717]/45" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#171717]">
          Approach
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((principle) => (
            <div
              key={principle.index}
              className="rounded-[20px] border border-black/[0.06] bg-white/90 p-6 shadow-sm"
            >
              <span className="font-mono text-xs text-[var(--fg-subtle)] tabular-nums">
                {principle.index}
              </span>
              <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#171717]">
                {principle.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack summary */}
      <section className="mt-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#171717]">
            Stack summary
          </h2>
          <Link
            href="/#skills"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717]/75 hover:text-[#171717]"
          >
            Full skills bento
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <dl className="mt-5 divide-y divide-black/[0.07] overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 shadow-sm">
          {SETUP_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-[160px_1fr] sm:items-center"
            >
              <dt className="font-mono text-xs text-[var(--fg-subtle)]">
                {spec.label}
              </dt>
              <dd className="text-sm text-[#171717]">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
