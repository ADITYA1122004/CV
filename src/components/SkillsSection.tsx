"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AudioLines,
  BarChart3,
  Bot,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  Figma,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Palette,
  PenTool,
  Send,
  Server,
  Sparkles,
  Terminal,
  TreePine,
  Triangle,
  Wand2,
  Zap,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup, type SkillItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const PASTEL_ICON_BG: Record<
  SkillGroup["iconKey"],
  { bg: string; fg: string }
> = {
  code: { bg: "#e4e4e7", fg: "#18181b" },
  globe: { bg: "#dcfcff", fg: "#0e7490" },
  brain: { bg: "#ffd8c7", fg: "#9a3412" },
  sparkles: { bg: "#fef9c3", fg: "#854d0e" },
  cloud: { bg: "#d1fae5", fg: "#065f46" },
  palette: { bg: "#fce7f3", fg: "#9d174d" },
};

function CategoryIcon({
  iconKey,
  color,
}: {
  iconKey: SkillGroup["iconKey"];
  color: string;
}) {
  const cls = "h-4.5 w-4.5";
  const style = { color };
  switch (iconKey) {
    case "code":
      return <Code2 className={cls} style={style} />;
    case "globe":
      return <Globe className={cls} style={style} />;
    case "brain":
      return <Brain className={cls} style={style} />;
    case "sparkles":
      return <Sparkles className={cls} style={style} />;
    case "cloud":
      return <Cloud className={cls} style={style} />;
    case "palette":
      return <Palette className={cls} style={style} />;
  }
}

function SkillIcon({ icon }: { icon: SkillItem["icon"] }) {
  const cls =
    "h-3.5 w-3.5 shrink-0 text-[#171717]/60 transition-colors group-hover/pill:text-[#171717]";
  switch (icon) {
    case "python":
      return <Terminal className={cls} />;
    case "sql":
      return <Database className={cls} />;
    case "javascript":
      return <Braces className={cls} />;
    case "html":
      return <FileCode2 className={cls} />;
    case "css":
      return <Layers className={cls} />;
    case "react":
      return <Cpu className={cls} />;
    case "django":
      return <Server className={cls} />;
    case "fastapi":
      return <Zap className={cls} />;
    case "wordpress":
      return <Layout className={cls} />;
    case "numpy":
      return <Boxes className={cls} />;
    case "pandas":
      return <BarChart3 className={cls} />;
    case "huggingface":
      return <Bot className={cls} />;
    case "t5":
      return <Brain className={cls} />;
    case "forest":
      return <TreePine className={cls} />;
    case "claude":
      return <Sparkles className={cls} />;
    case "gemini":
      return <Sparkles className={cls} />;
    case "codex":
      return <Code2 className={cls} />;
    case "elevenlabs":
      return <AudioLines className={cls} />;
    case "stitch":
      return <Wand2 className={cls} />;
    case "vercel":
      return <Triangle className={cls} />;
    case "supabase":
      return <Zap className={cls} />;
    case "sqlite":
      return <HardDrive className={cls} />;
    case "github":
      return <GitBranch className={cls} />;
    case "postman":
      return <Send className={cls} />;
    case "docker":
      return <Container className={cls} />;
    case "figma":
      return <Figma className={cls} />;
    case "canva":
      return <PenTool className={cls} />;
  }
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <Reveal>
        <div className="max-w-2xl space-y-3">
          <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] sm:text-5xl">
            Capabilities &amp; stack
          </h2>
          <p className="text-base leading-relaxed">
            <span className="font-medium text-[#171717]">
              27 tools organized by craft.
            </span>{" "}
            <span className="text-[var(--fg-muted)]">
              From Python backends and applied ML transformers to React,
              Supabase, Docker, and Figma UI/UX.
            </span>
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => {
          const tint = PASTEL_ICON_BG[group.iconKey];
          return (
            <Reveal key={group.title} delay={idx * 0.06} className="h-full">
              <div className="group/card flex h-full flex-col rounded-[20px] border border-black/[0.06] bg-white/88 p-6 shadow-[0_12px_32px_-20px_rgba(23,23,23,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_45px_-22px_rgba(23,23,23,0.24)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <motion.span
                      whileHover={
                        prefersReducedMotion ? undefined : { rotate: -8, scale: 1.08 }
                      }
                      transition={{ type: "spring", stiffness: 420, damping: 20 }}
                      style={{ backgroundColor: tint.bg }}
                      className="flex h-10 w-10 items-center justify-center rounded-[12px] transition-transform duration-300 group-hover/card:scale-105"
                    >
                      <CategoryIcon iconKey={group.iconKey} color={tint.fg} />
                    </motion.span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-[#171717]">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[10px] text-[#171717]/45 tabular-nums">
                        {group.skills.length} skills
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-[#171717]/35 tabular-nums">
                    {group.index}
                  </span>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-[var(--fg-muted)]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-black/[0.06] pt-4">
                  {group.skills.map((skill, sIdx) => (
                    <motion.span
                      key={skill.name}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
                      transition={{
                        opacity: { duration: 0.25, delay: idx * 0.03 + sIdx * 0.035 },
                        scale: { type: "spring", stiffness: 420, damping: 22 },
                        y: { type: "spring", stiffness: 420, damping: 22 },
                      }}
                      className="group/pill inline-flex cursor-default items-center gap-1.5 rounded-lg border border-black/[0.07] bg-[#f5f3ee] px-2.5 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:border-black/20 hover:bg-white hover:shadow-sm"
                    >
                      <SkillIcon icon={skill.icon} />
                      <span>{skill.name}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
