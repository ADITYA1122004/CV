import type { Metadata } from "next";
import { WorkArchive } from "@/components/WorkArchive";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Directory",
  description:
    "Project directory for Aditya S across full-stack development and applied AI/ML.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-20 sm:px-8 sm:pt-32">
      <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
        <h1 className="text-4xl font-bold tracking-[-0.04em] text-[#171717] sm:text-5xl">
          Directory
        </h1>
        <p className="text-base leading-relaxed">
          <span className="font-medium text-[#171717]">
            {PROJECTS.length} featured projects.
          </span>{" "}
          <span className="text-[var(--fg-muted)]">
            Filter by category, search by technology, or toggle between grid and
            index views.
          </span>
        </p>
      </div>

      <WorkArchive />
    </div>
  );
}
