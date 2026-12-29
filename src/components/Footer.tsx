"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { LiveClock } from "@/components/LiveClock";

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`px-5 pt-6 pb-20 sm:px-8 sm:pb-12 ${
        pathname === "/" ? "lg:hidden" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-black/[0.08] pt-6 text-xs text-[var(--fg-subtle)] sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
          <span className="font-medium text-[#171717]">
            © {year} {SITE_CONFIG.name}
          </span>
          <span>·</span>
          <span>{SITE_CONFIG.location}</span>
          <span>·</span>
          <LiveClock compact />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/work"
            className="text-[#171717]/65 transition-colors hover:text-[#171717]"
          >
            Directory
          </Link>
          <Link
            href="/about"
            className="text-[#171717]/65 transition-colors hover:text-[#171717]"
          >
            About
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="hud-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#171717] transition-transform hover:scale-[1.03]"
          >
            Top
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
