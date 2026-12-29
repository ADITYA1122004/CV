import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[75vh] max-w-xl flex-col items-start justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-xs font-medium tracking-wider text-[var(--fg-subtle)] uppercase">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.04em] text-[#171717] sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
        The link may be outdated or moved. Use{" "}
        <kbd className="rounded border border-black/10 bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#171717]">
          ⌘K
        </kbd>{" "}
        to jump anywhere, or return home.
      </p>
      <Link
        href="/"
        className="hud-pill mt-7 inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium text-[#171717] transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>
    </div>
  );
}
