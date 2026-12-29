"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BarChart3,
  Bot,
  Boxes,
  Braces,
  Brain,
  CheckCircle2,
  ChevronDown,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Figma,
  FileCode2,
  GitBranch,
  Globe,
  GraduationCap,
  HardDrive,
  Layers,
  Layout,
  Mail,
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
import {
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  SITE_CONFIG,
  SKILL_GROUPS,
  type ProjectCategory,
  type SkillGroup,
  type SkillItem,
} from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SegmentedRadio } from "@/components/SegmentedRadio";
import { SlideButton } from "@/components/SlideButton";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SpotlightCard } from "@/components/SpotlightCard";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { LiveClock } from "@/components/LiveClock";

/* Chapter definitions and normalized scroll windows (with generous dwell plateaus) */
const CHAPTERS = [
  { id: "intro", label: "Start", target: 0 },
  { id: "work", label: "Work", target: 0.25 },
  { id: "skills", label: "Skills", target: 0.5 },
  { id: "experience", label: "Experience", target: 0.75 },
  { id: "contact", label: "Contact", target: 1 },
] as const;

const CATEGORIES: Array<{ value: "All" | ProjectCategory; label: string }> = [
  { value: "All", label: "All" },
  { value: "Full-Stack", label: "Full-Stack" },
  { value: "AI / ML", label: "AI / ML" },
];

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
  const cls = "h-4 w-4";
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
  const cls = "h-3 w-3 shrink-0 text-[#171717]/60";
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

interface DepthLayerProps {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  isFirst?: boolean;
  isLast?: boolean;
  active: boolean;
  children: ReactNode;
}

/**
 * Single chapter positioned in 3D camera depth:
 * Emerges small + blurred from behind -> glides into crisp focus -> flies past camera.
 */
function DepthLayer({
  progress,
  range,
  isFirst = false,
  isLast = false,
  active,
  children,
}: DepthLayerProps) {
  const [enter, holdStart, holdEnd, exit] = range;

  const opacity = useTransform(
    progress,
    isFirst
      ? [0, holdEnd, exit]
      : isLast
        ? [enter, holdStart, 1]
        : [enter, holdStart, holdEnd, exit],
    isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const scale = useTransform(
    progress,
    isFirst
      ? [0, holdEnd, exit]
      : isLast
        ? [enter, holdStart, 1]
        : [enter, holdStart, holdEnd, exit],
    isFirst ? [1, 1.01, 1.48] : isLast ? [0.66, 1, 1] : [0.66, 1, 1.02, 1.46]
  );

  const y = useTransform(
    progress,
    isFirst
      ? [0, holdEnd, exit]
      : isLast
        ? [enter, holdStart, 1]
        : [enter, holdStart, holdEnd, exit],
    isFirst ? [0, 0, -48] : isLast ? [52, 0, 0] : [52, 0, 0, -48]
  );

  const blurPx = useTransform(
    progress,
    isFirst
      ? [0, holdEnd, exit]
      : isLast
        ? [enter, holdStart, 1]
        : [enter, holdStart, holdEnd, exit],
    isFirst ? [0, 0, 10] : isLast ? [10, 0, 0] : [10, 0, 0, 10]
  );

  const filter = useTransform(blurPx, (v) =>
    v <= 0.1 ? "none" : `blur(${v.toFixed(1)}px)`
  );

  return (
    <motion.div
      style={{
        opacity,
        scale,
        y,
        filter,
        pointerEvents: active ? "auto" : "none",
      }}
      className="absolute inset-0 flex items-center justify-center px-8 pt-[76px] pb-8 will-change-transform xl:px-14"
      aria-hidden={!active}
    >
      <div className="w-full max-w-[1020px] xl:max-w-6xl">{children}</div>
    </motion.div>
  );
}

/**
 * Ambient depth-traveling squircle particle that rushes radially outward as you scroll.
 */
function AmbientFlySquircle({
  progress,
  offset,
  baseX,
  baseY,
  dirX,
  dirY,
  bg,
  fg,
  icon,
  size = 54,
}: {
  progress: MotionValue<number>;
  offset: number;
  baseX: number;
  baseY: number;
  dirX: number;
  dirY: number;
  bg: string;
  fg: string;
  icon: ReactNode;
  size?: number;
}) {
  // Continuous repeating depth phase [0..1]
  const phase = useTransform(progress, (p) => {
    const raw = (p * 3.2 + offset) % 1;
    return raw < 0 ? raw + 1 : raw;
  });

  const x = useTransform(phase, (t) => `${baseX + dirX * Math.pow(t, 1.35) * 28}vw`);
  const y = useTransform(phase, (t) => `${baseY + dirY * Math.pow(t, 1.35) * 26}vh`);
  const scale = useTransform(phase, [0, 0.5, 1], [0.48, 0.9, 1.32]);
  const opacity = useTransform(phase, [0, 0.2, 0.65, 0.95, 1], [0, 0.42, 0.5, 0.06, 0]);
  const blur = useTransform(phase, [0, 0.35, 0.72, 1], [5, 1.5, 0.8, 4]);
  const filter = useTransform(blur, (v) => `blur(${v.toFixed(1)}px)`);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        backgroundColor: bg,
        color: fg,
        x,
        y,
        scale,
        opacity,
        filter,
      }}
      className="pointer-events-none fixed z-0 flex items-center justify-center rounded-[18px] shadow-[0_16px_34px_-12px_rgba(23,23,23,0.18)] ring-1 ring-black/[0.05] will-change-transform"
    >
      {icon}
    </motion.div>
  );
}

interface SpatialJourneyProps {
  fallback: ReactNode;
}

export function SpatialJourney({ fallback }: SpatialJourneyProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");

  // Contact form state for Chapter 4
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const totalSkills = SKILL_GROUPS.reduce((sum, g) => sum + g.skills.length, 0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Inertial camera glide for smooth mouse-wheel travel
  const progress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // Subtle background shift across the flight
  const bgGradient = useTransform(
    progress,
    [0, 0.35, 0.7, 1],
    [
      "linear-gradient(180deg, #e1e0da 0%, #eae5d8 100%)",
      "linear-gradient(180deg, #e5e3db 0%, #eee7d2 100%)",
      "linear-gradient(180deg, #eae5d7 0%, #f2e8cd 100%)",
      "linear-gradient(180deg, #efe7d1 0%, #f5e9c9 100%)",
    ]
  );

  // Subtle mouse tilt parallax for ambient squircles
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const py = useSpring(mouseY, { stiffness: 100, damping: 20 });
  const cloudX = useTransform(px, [-1, 1], [-22, 22]);
  const cloudY = useTransform(py, [-1, 1], [-14, 14]);
  const ringScale = useTransform(progress, [0, 1], [0.85, 1.35]);
  const ringOpacity = useTransform(progress, [0, 0.5, 1], [0.45, 0.25, 0.45]);

  useMotionValueEvent(progress, "change", (latest) => {
    if (latest < 0.145) setActiveIdx(0);
    else if (latest < 0.395) setActiveIdx(1);
    else if (latest < 0.645) setActiveIdx(2);
    else if (latest < 0.895) setActiveIdx(3);
    else setActiveIdx(4);
  });

  const scrollToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetTop = el.offsetTop + maxScroll * CHAPTERS[idx].target;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  // Support external hash jumps (e.g. /#contact, /#skills, /#work, /#experience)
  useEffect(() => {
    const handleHashJump = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const idx = CHAPTERS.findIndex((c) => c.id === hash);
      if (idx !== -1 && window.innerWidth >= 1024) {
        window.setTimeout(() => scrollToChapter(idx), 60);
      }
    };

    const handleCustomJump = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      const idx = CHAPTERS.findIndex((c) => c.id === detail);
      if (idx !== -1 && window.innerWidth >= 1024) {
        scrollToChapter(idx);
      }
    };

    handleHashJump();
    window.addEventListener("hashchange", handleHashJump);
    window.addEventListener("spatial-jump", handleCustomJump);
    return () => {
      window.removeEventListener("hashchange", handleHashJump);
      window.removeEventListener("spatial-jump", handleCustomJump);
    };
  }, []);

  const filteredProjects =
    category === "All"
      ? PROJECTS.filter((p) => p.featured)
      : PROJECTS.filter((p) => p.category === category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out your name, email, and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (prefersReducedMotion) {
    return <>{fallback}</>;
  }

  return (
    <>
      {/* MOBILE / TABLET (< 1024px): Clean linear unpinned scroll layout */}
      <div className="lg:hidden">{fallback}</div>

      {/* DESKTOP (>= 1024px): Full 3D Z-Axis Travelling Camera Flight */}
      <div
        ref={trackRef}
        className="relative hidden h-[560vh] lg:block"
        onMouseMove={(e) => {
          mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
          mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
        }}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Smoothly shifting warm-stone sunlit backdrop */}
          <motion.div
            aria-hidden="true"
            style={{ background: bgGradient }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Drifting translucent organic cloud halos */}
          <motion.div
            aria-hidden="true"
            style={{ x: cloudX, y: cloudY }}
            className="spatial-cloud pointer-events-none absolute top-[12%] left-[8%] h-72 w-96 rounded-full opacity-90"
          />
          <motion.div
            aria-hidden="true"
            style={{ x: cloudX, y: cloudY }}
            className="spatial-cloud pointer-events-none absolute right-[8%] bottom-[14%] h-72 w-[460px] rounded-full opacity-85"
          />
          <div
            aria-hidden="true"
            className="spatial-halo pointer-events-none absolute inset-0"
          />

          {/* Depth-travelling ambient squircles rushing along the outer viewport edges */}
          <AmbientFlySquircle
            progress={progress}
            offset={0.04}
            baseX={-41}
            baseY={-22}
            dirX={-0.35}
            dirY={-0.45}
            bg="#171717"
            fg="#ffffff"
            icon={<Terminal className="h-5 w-5" />}
            size={48}
          />
          <AmbientFlySquircle
            progress={progress}
            offset={0.22}
            baseX={41}
            baseY={-20}
            dirX={0.35}
            dirY={-0.42}
            bg="#dcfcff"
            fg="#0e7490"
            icon={<Cpu className="h-5 w-5" />}
            size={46}
          />
          <AmbientFlySquircle
            progress={progress}
            offset={0.41}
            baseX={-42}
            baseY={20}
            dirX={-0.35}
            dirY={0.42}
            bg="#ffe0cf"
            fg="#9a3412"
            icon={<Brain className="h-5 w-5" />}
            size={48}
          />
          <AmbientFlySquircle
            progress={progress}
            offset={0.62}
            baseX={42}
            baseY={22}
            dirX={0.35}
            dirY={0.4}
            bg="#ffffff"
            fg="#171717"
            icon={<Figma className="h-5 w-5" />}
            size={48}
          />
          <AmbientFlySquircle
            progress={progress}
            offset={0.79}
            baseX={-44}
            baseY={-2}
            dirX={-0.25}
            dirY={-0.18}
            bg="#d1fae5"
            fg="#065f46"
            icon={<Database className="h-4 w-4" />}
            size={42}
          />
          <AmbientFlySquircle
            progress={progress}
            offset={0.91}
            baseX={44}
            baseY={2}
            dirX={0.25}
            dirY={0.18}
            bg="#fef9c3"
            fg="#854d0e"
            icon={<Sparkles className="h-4 w-4" />}
            size={42}
          />

          {/* Subtle radial perspective grid cue */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
          >
            <motion.div
              style={{ scale: ringScale, opacity: ringOpacity }}
              className="h-[520px] w-[520px] rounded-full border border-[#171717]/10"
            />
          </div>

          {/* RIGHT-EDGE INTERACTIVE CAMERA CHAPTER DOT RAIL */}
          <nav
            className="fixed top-1/2 right-6 z-40 flex -translate-y-1/2 flex-col items-end gap-3.5"
            aria-label="Scroll journey chapters"
          >
            {CHAPTERS.map((ch, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  className="group flex cursor-pointer items-center gap-2.5"
                  aria-label={`Fly to ${ch.label}`}
                >
                  <span
                    className={`rounded-full bg-white/80 px-2 py-0.5 font-mono text-[9.5px] tracking-wider uppercase shadow-sm backdrop-blur-sm transition-all duration-200 ${
                      isActive
                        ? "translate-x-0 font-semibold text-[#171717] opacity-100"
                        : "translate-x-1 text-[#171717]/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <motion.span
                    animate={{ scale: isActive ? 1.3 : 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    className={`block rounded-full transition-colors ${
                      isActive
                        ? "h-2.5 w-2.5 bg-[#171717]"
                        : "h-1.5 w-1.5 bg-[#171717]/25 group-hover:bg-[#171717]/65"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* CHAPTER 0: HERO START */}
          <DepthLayer
            progress={progress}
            range={[0, 0, 0.085, 0.195]}
            isFirst
            active={activeIdx === 0}
          >
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-[76px] leading-[1.03] font-bold tracking-[-0.04em] text-[#171717] xl:text-[88px]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {SITE_CONFIG.name} builds
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    className="block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  >
                    useful web &amp; AI.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-5 max-w-xl text-[19px] leading-relaxed"
              >
                <span className="font-medium text-[#171717]">
                  B.Tech in AI &amp; Data Science (CGPA {EDUCATION.scoreValue}).
                </span>{" "}
                <span className="text-[var(--fg-muted)]">
                  Crafting Python full-stack products, UI/UX flows in Figma, and
                  applied ML/LLM pipelines.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex items-center justify-center gap-3.5"
              >
                <SlideButton onClick={() => scrollToChapter(1)}>
                  Explore work
                </SlideButton>
                <Link
                  href="/about"
                  className="hud-pill inline-flex h-[50px] items-center rounded-[15px] px-6 text-[15px] font-medium text-[#171717] transition-transform hover:scale-[1.03]"
                >
                  About me
                </Link>
              </motion.div>

              <button
                type="button"
                onClick={() => scrollToChapter(1)}
                className="mx-auto mt-16 flex cursor-pointer flex-col items-center gap-1 text-[11px] font-medium tracking-wide text-[#171717]/50 transition-colors hover:text-[#171717]"
              >
                <span>Scroll to travel</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
            </div>
          </DepthLayer>

          {/* CHAPTER 1: SELECTED WORK */}
          <DepthLayer
            progress={progress}
            range={[0.145, 0.215, 0.325, 0.425]}
            active={activeIdx === 1}
          >
            <div>
              <div className="flex items-end justify-between gap-6">
                <div className="max-w-xl space-y-2">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    01 / Selected Work
                  </div>
                  <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] xl:text-5xl">
                    Featured projects
                  </h2>
                  <p className="text-sm leading-relaxed">
                    <span className="font-medium text-[#171717]">
                      Real products and applied ML pipelines.
                    </span>{" "}
                    <span className="text-[var(--fg-muted)]">
                      Click any card for full architecture details.
                    </span>
                  </p>
                </div>

                <SegmentedRadio
                  name="spatial-work-category"
                  options={CATEGORIES}
                  value={category}
                  onChange={setCategory}
                  ariaLabel="Filter projects by category"
                  className="shrink-0"
                />
              </div>

              <motion.div layout className="mt-7 grid grid-cols-2 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.div
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.93 }}
                      transition={{ duration: 0.28 }}
                    >
                      <SpotlightCard tiltMax={3.5}>
                        <Link
                          href={`/work/${project.slug}`}
                          className="spatial-dark-card group flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-4 text-white"
                        >
                          <div className="overflow-hidden rounded-[13px] border border-white/10 bg-[#0b0c0e]">
                            <ProjectPreview
                              variant={project.preview}
                              className="h-[228px] border-b-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </div>

                          <div className="mt-4 px-1 pb-1">
                            <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-white/55">
                              <span>
                                {project.category} · {project.year}
                              </span>
                              {project.status && (
                                <span
                                  className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                    project.status === "Completed"
                                      ? "bg-emerald-400/15 text-emerald-300"
                                      : "bg-amber-300/15 text-amber-200"
                                  }`}
                                >
                                  {project.status}
                                </span>
                              )}
                            </div>

                            <div className="mt-1.5 flex items-start justify-between gap-3">
                              <h3 className="text-xl leading-tight font-semibold tracking-[-0.02em] text-white">
                                {project.title}
                              </h3>
                              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-white/55 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                            </div>

                            <p className="mt-1.5 text-xs leading-relaxed text-white/68">
                              {project.tagline}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                              {project.stack.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md bg-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-white/80"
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

              <div className="mt-5 flex justify-end">
                <Link
                  href="/work"
                  className="hud-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-[#171717] transition-transform hover:scale-[1.03]"
                >
                  Open full directory
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </DepthLayer>

          {/* CHAPTER 2: SKILLS & STACK */}
          <DepthLayer
            progress={progress}
            range={[0.395, 0.465, 0.575, 0.675]}
            active={activeIdx === 2}
          >
            <div>
              <div className="mb-6 flex items-end justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    02 / Capabilities &amp; Stack
                  </div>
                  <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] xl:text-5xl">
                    27 tools across 6 crafts
                  </h2>
                </div>
                <p className="max-w-xs text-right text-xs leading-relaxed text-[var(--fg-muted)]">
                  From Python backends &amp; ML transformers to React, Supabase,
                  Docker &amp; Figma UI/UX.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {SKILL_GROUPS.map((group) => {
                  const tint = PASTEL_ICON_BG[group.iconKey];
                  return (
                    <div
                      key={group.title}
                      className="flex flex-col rounded-[20px] border border-black/[0.06] bg-white/90 p-4.5 shadow-[0_12px_30px_-20px_rgba(23,23,23,0.18)] backdrop-blur-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            style={{ backgroundColor: tint.bg }}
                            className="flex h-8.5 w-8.5 items-center justify-center rounded-[10px]"
                          >
                            <CategoryIcon iconKey={group.iconKey} color={tint.fg} />
                          </span>
                          <div>
                            <h3 className="text-sm font-semibold tracking-tight text-[#171717]">
                              {group.title}
                            </h3>
                            <span className="font-mono text-[9.5px] text-[#171717]/45 tabular-nums">
                              {group.skills.length} skills
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#171717]/35">
                          {group.index}
                        </span>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-black/[0.06] pt-3">
                        {group.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-1.5 rounded-md border border-black/[0.07] bg-[#f5f3ee] px-2 py-1 text-[11px] font-medium text-[#171717]"
                          >
                            <SkillIcon icon={skill.icon} />
                            <span>{skill.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </DepthLayer>

          {/* CHAPTER 3: EXPERIENCE, EDUCATION & METRICS */}
          <DepthLayer
            progress={progress}
            range={[0.645, 0.715, 0.825, 0.915]}
            active={activeIdx === 3}
          >
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-6">
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    03 / Experience &amp; Education
                  </div>
                  <h2 className="text-4xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] xl:text-5xl">
                    Where I&apos;ve learned &amp; shipped
                  </h2>
                </div>

                {/* Compact KPI pill trio */}
                <div className="flex items-center gap-2.5">
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-4 py-2 text-center shadow-sm">
                    <div className="text-xl font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={Number(EDUCATION.scoreValue)} decimals={2} />
                    </div>
                    <div className="font-mono text-[9.5px] text-[var(--fg-subtle)] uppercase">
                      CGPA
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-4 py-2 text-center shadow-sm">
                    <div className="text-xl font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={EXPERIENCE.length} padStart={2} />
                    </div>
                    <div className="font-mono text-[9.5px] text-[var(--fg-subtle)] uppercase">
                      Interns
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-4 py-2 text-center shadow-sm">
                    <div className="text-xl font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={totalSkills} />
                    </div>
                    <div className="font-mono text-[9.5px] text-[var(--fg-subtle)] uppercase">
                      Skills
                    </div>
                  </div>
                </div>
              </div>

              {/* White 3-column tabular ledger */}
              <div className="overflow-hidden rounded-[22px] border border-black/[0.06] bg-white/94 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm">
                <div className="divide-y divide-black/[0.07]">
                  {EXPERIENCE.map((item) => (
                    <div
                      key={item.company}
                      className="grid grid-cols-[200px_1fr_165px] items-start gap-6 px-7 py-4.5"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#171717]">
                          {item.company}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[var(--fg-muted)]">
                          {item.role}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs leading-relaxed text-[#171717]/80">
                          {item.summary}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {item.highlights.map((b) => (
                            <span
                              key={b}
                              className="rounded bg-[#f3f0e9] px-2 py-0.5 text-[10.5px] text-[#171717]/75"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-right font-mono text-[11px] text-[var(--fg-subtle)] tabular-nums">
                        <div>{item.period}</div>
                        <div className="mt-0.5 text-[10px]">{item.duration}</div>
                      </div>
                    </div>
                  ))}

                  <div className="grid grid-cols-[200px_1fr_165px] items-center gap-6 px-7 py-4.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3e8cc] text-[#171717]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#171717]">
                          B.Tech
                        </div>
                        <div className="text-[11px] text-[var(--fg-muted)]">
                          AI &amp; Data Science
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-medium text-[#171717]">
                      {EDUCATION.degree} — {EDUCATION.field}
                    </div>

                    <div className="text-right">
                      <span className="inline-flex rounded-full bg-[#171717] px-3 py-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                        {EDUCATION.scoreLabel} {EDUCATION.scoreValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-black/[0.07] bg-[#faf8f3] px-7 py-3">
                  <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
                    Updated for 2026
                  </span>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#efede7] px-3 py-1 text-xs font-medium text-[#171717] transition-colors hover:bg-[#e5e2da]"
                  >
                    Full profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </DepthLayer>

          {/* CHAPTER 4: CONTACT & END BAR */}
          <DepthLayer
            progress={progress}
            range={[0.885, 0.945, 1, 1]}
            isLast
            active={activeIdx === 4}
          >
            <div className="space-y-8">
              <div className="grid grid-cols-12 items-center gap-10">
                <div className="col-span-5 space-y-5">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    04 / Contact
                  </div>
                  <h2 className="text-5xl leading-[1.03] font-bold tracking-[-0.04em] text-[#171717]">
                    Let&apos;s build something together.
                  </h2>
                  <p className="text-sm leading-relaxed">
                    <span className="font-medium text-[#171717]">
                      Open to internships and full-stack / AI roles.
                    </span>{" "}
                    <span className="text-[var(--fg-muted)]">
                      Send a note here or reach out directly via email.
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <SlideButton href={`mailto:${SITE_CONFIG.email}`}>
                      <Mail className="h-4 w-4" />
                      Send an email
                    </SlideButton>
                    <CopyEmailButton className="rounded-[15px]" />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/[0.08] pt-4 text-xs font-medium text-[#171717]/75">
                    <CopyEmailButton variant="inline" />
                    {SITE_CONFIG.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#171717]"
                      >
                        {s.label}
                        <ArrowUpRight className="h-3 w-3 opacity-60" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="col-span-7">
                  <div className="rounded-[22px] border border-black/[0.06] bg-white/94 p-6 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm">
                    {submitted ? (
                      <div className="flex flex-col items-start gap-3 py-8">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171717] text-white">
                          <CheckCircle2 className="h-5 w-5" />
                        </span>
                        <h3 className="text-xl font-semibold text-[#171717]">
                          Message drafted — thanks, {name.trim().split(" ")[0]}.
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                          Demo mode active. Connect Resend or Formspree in{" "}
                          <code className="rounded bg-[#f2efe8] px-1 py-0.5 font-mono text-[11px] text-[#171717]">
                            SpatialJourney.tsx
                          </code>{" "}
                          to deliver submissions.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setName("");
                            setEmail("");
                            setMessage("");
                          }}
                          className="cursor-pointer rounded-lg bg-[#efede7] px-3.5 py-1.5 text-xs font-medium text-[#171717]"
                        >
                          Send another
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                        <div className="grid grid-cols-2 gap-3.5">
                          <label className="block space-y-1">
                            <span className="font-mono text-[10px] text-[var(--fg-subtle)] uppercase">
                              Name
                            </span>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Alex Rivera"
                              className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
                            />
                          </label>
                          <label className="block space-y-1">
                            <span className="font-mono text-[10px] text-[var(--fg-subtle)] uppercase">
                              Email
                            </span>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="alex@company.com"
                              className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
                            />
                          </label>
                        </div>

                        <label className="block space-y-1">
                          <span className="font-mono text-[10px] text-[var(--fg-subtle)] uppercase">
                            Message
                          </span>
                          <textarea
                            rows={4}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell me about the role, internship, or project you have in mind..."
                            className="w-full resize-none rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3.5 py-2.5 text-sm leading-relaxed text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
                          />
                        </label>

                        {error && (
                          <p className="font-mono text-xs text-red-700" role="alert">
                            {error}
                          </p>
                        )}

                        <div className="flex items-center justify-between gap-4 pt-1">
                          <span className="font-mono text-[10.5px] text-[var(--fg-subtle)]">
                            Demo form — wire email endpoint before launch.
                          </span>
                          <SlideButton type="submit">
                            Send message
                            <Send className="h-4 w-4" />
                          </SlideButton>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black/[0.08] pt-4 font-mono text-[11px] text-[var(--fg-subtle)]">
                <span>
                  © {new Date().getFullYear()} {SITE_CONFIG.name} ·{" "}
                  {SITE_CONFIG.location} · <LiveClock compact />
                </span>
                <button
                  type="button"
                  onClick={() => scrollToChapter(0)}
                  className="hud-pill cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-medium text-[#171717]"
                >
                  Back to start ↑
                </button>
              </div>
            </div>
          </DepthLayer>
        </div>
      </div>
    </>
  );
}
