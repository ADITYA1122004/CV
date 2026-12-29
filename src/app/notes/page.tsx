import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, PenLine } from "lucide-react";
import { ENGINEERING_NOTES } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Notes",
  description: "Engineering notes and write-ups by Aditya S.",
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-28 pb-24 sm:px-8 sm:pt-32">
      <div className="mb-10 max-w-2xl space-y-3">
        <h1 className="text-4xl font-bold tracking-[-0.04em] text-[#171717] sm:text-5xl">
          Notes &amp; write-ups
        </h1>
        <p className="text-base leading-relaxed text-[var(--fg-muted)]">
          Short technical write-ups, project breakdowns, and lessons learned
          across Python full-stack and AI/ML builds.
        </p>
      </div>

      {ENGINEERING_NOTES.length === 0 ? (
        <div className="rounded-[22px] border border-black/[0.06] bg-white/92 p-8 shadow-sm sm:p-10">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8cc] text-[#171717]">
            <PenLine className="h-4.5 w-4.5" />
          </span>
          <h2 className="mt-5 text-xl font-semibold text-[#171717]">
            First notes coming soon
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
            No articles are published yet. Add entries to{" "}
            <code className="rounded bg-[#f2efe8] px-1.5 py-0.5 font-mono text-xs text-[#171717]">
              ENGINEERING_NOTES
            </code>{" "}
            inside{" "}
            <code className="rounded bg-[#f2efe8] px-1.5 py-0.5 font-mono text-xs text-[#171717]">
              src/data/portfolio.ts
            </code>{" "}
            whenever you&apos;re ready.
          </p>
          <Link
            href="/"
            className="hud-pill mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-[#171717]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-black/[0.07] overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 shadow-sm">
          {ENGINEERING_NOTES.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group block p-7 transition-colors hover:bg-black/[0.02]"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--fg-subtle)]">
                <span className="tabular-nums">{note.date}</span>
                <span>·</span>
                <span>{note.readTime}</span>
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-4">
                <h2 className="text-xl font-semibold text-[#171717]">
                  {note.title}
                </h2>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#171717]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#171717]" />
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)]">
                {note.excerpt}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
