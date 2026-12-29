import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCE, SKILL_GROUPS } from "@/data/portfolio";
import { HeroShowcase } from "@/components/HeroShowcase";
import { WorkSection } from "@/components/WorkSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export default function HomePage() {
  const totalSkills = SKILL_GROUPS.reduce((sum, g) => sum + g.skills.length, 0);

  return (
    <div className="relative">
      {/* Centered Spatial Hero with floating squircles & dot rail */}
      <HeroShowcase />

      {/* Metric Callout Trio (Carnevale-style crisp white bento cards) */}
      <section className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-[20px] border border-black/[0.06] bg-white/88 p-6 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.16)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:bg-white">
              <div className="text-4xl font-bold tracking-[-0.04em] text-[#171717] tabular-nums sm:text-5xl">
                <AnimatedCounter value={Number(EDUCATION.scoreValue)} decimals={2} />
              </div>
              <div className="mt-2 text-sm font-semibold text-[#171717]">
                Academic CGPA
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                B.Tech in {EDUCATION.field}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.07}>
            <div className="h-full rounded-[20px] border border-black/[0.06] bg-white/88 p-6 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.16)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:bg-white">
              <div className="text-4xl font-bold tracking-[-0.04em] text-[#171717] tabular-nums sm:text-5xl">
                <AnimatedCounter value={EXPERIENCE.length} padStart={2} />
              </div>
              <div className="mt-2 text-sm font-semibold text-[#171717]">
                Internships completed
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                Beta (Python Full-Stack) &amp; Rasa.ai Labs (ML/LLM)
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="h-full rounded-[20px] border border-black/[0.06] bg-white/88 p-6 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.16)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:bg-white">
              <div className="text-4xl font-bold tracking-[-0.04em] text-[#171717] tabular-nums sm:text-5xl">
                <AnimatedCounter value={totalSkills} />
              </div>
              <div className="mt-2 text-sm font-semibold text-[#171717]">
                Skills &amp; AI tools
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
                Across web dev, ML, cloud, devops, and Figma UI/UX
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects: dark-scrimmed 2-column portrait cards + Uiverse SegmentedRadio */}
      <WorkSection />

      {/* Skills: pastel squircle bento cards with icons */}
      <SkillsSection />

      {/* Experience & Education: Crisp white rounded 3-column tabular ledger */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] sm:text-5xl">
              Experience &amp; education
            </h2>
            <p className="text-base leading-relaxed">
              <span className="font-medium text-[#171717]">
                A clean index of where I&apos;ve learned and shipped.
              </span>{" "}
              <span className="text-[var(--fg-muted)]">
                Hands-on internships in Python full-stack engineering and
                applied ML/LLM systems.
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/92 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm">
            <div className="divide-y divide-black/[0.07]">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.company}
                  className="grid grid-cols-1 gap-3 px-6 py-7 transition-colors hover:bg-black/[0.015] md:grid-cols-[220px_1fr_170px] md:items-start md:gap-8 md:px-8"
                >
                  <div>
                    <div className="text-base font-semibold text-[#171717]">
                      {item.company}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--fg-muted)]">
                      {item.role}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-sm leading-relaxed text-[#171717]/80">
                      {item.summary}
                    </p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#171717]/40" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#f2efe8] px-2 py-0.5 font-mono text-[10.5px] text-[#171717]/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[var(--fg-subtle)] tabular-nums md:text-right">
                    <div>{item.period}</div>
                    <div className="mt-1 text-[11px]">{item.duration}</div>
                  </div>
                </div>
              ))}

              {/* Education row */}
              <div
                id="education"
                className="grid grid-cols-1 gap-3 px-6 py-7 transition-colors hover:bg-black/[0.015] md:grid-cols-[220px_1fr_170px] md:items-start md:gap-8 md:px-8"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3e8cc] text-[#171717]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-base font-semibold text-[#171717]">
                      B.Tech
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--fg-muted)]">
                      AI &amp; Data Science
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-[#171717]">
                    {EDUCATION.degree} — {EDUCATION.field}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {EDUCATION.focus.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md bg-[#f2efe8] px-2 py-0.5 font-mono text-[10.5px] text-[#171717]/75"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="font-mono text-xs text-[#171717] tabular-nums md:text-right">
                  <span className="inline-flex rounded-full bg-[#171717] px-3 py-1 text-[11px] font-semibold text-white">
                    {EDUCATION.scoreLabel} {EDUCATION.scoreValue}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-black/[0.07] bg-[#faf8f3] px-6 py-4 md:px-8">
              <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                Updated for 2026
              </span>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#efede7] px-3.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:bg-[#e5e2da]"
              >
                Full profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact */}
      <ContactSection />
    </div>
  );
}
