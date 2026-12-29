import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ENGINEERING_NOTES } from "@/data/portfolio";

export function generateStaticParams() {
  return ENGINEERING_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = ENGINEERING_NOTES.find((n) => n.slug === slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.excerpt,
  };
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = ENGINEERING_NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/notes"
        className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to notes
      </Link>

      <header className="mt-8 space-y-4 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--fg-subtle)]">
          <span className="tabular-nums">{note.date}</span>
          <span>·</span>
          <span>{note.readTime}</span>
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10.5px] text-[var(--fg-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl leading-tight font-medium tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
          {note.title}
        </h1>
        <p className="text-base leading-relaxed text-[var(--fg-muted)]">
          {note.excerpt}
        </p>
      </header>

      <div className="mt-10 space-y-8">
        {note.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            {section.heading && (
              <h2 className="text-xl font-medium tracking-tight text-[var(--fg)]">
                {section.heading}
              </h2>
            )}
            {section.paragraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className="text-[15.5px] leading-[1.75] text-[var(--fg-muted)]"
              >
                {p}
              </p>
            ))}
            {section.code && (
              <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#0d0d10]">
                <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 font-mono text-[10.5px] text-[var(--fg-subtle)] uppercase">
                  <span>{section.code.language}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--fg)]">
                  <code>{section.code.content}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-14 border-t border-[var(--border)] pt-8">
        <Link
          href="/notes"
          className="inline-flex items-center gap-2 text-sm text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
        >
          <ArrowLeft className="h-4 w-4" />
          All engineering notes
        </Link>
      </div>
    </article>
  );
}
