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
import TechText from "@/components/TechText";

/* Chapter scroll stops [0..1] across a punchy 420vh travelling track */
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

/**
 * Repeating depth tunnel ring that expands continuously as the user scrolls,
 * giving instant forward-travelling feedback on every scroll notch.
 */
function DepthTunnelRing({
  progress,
  offset,
}: {
  progress: MotionValue<number>;
  offset: number;
}) {
  const phase = useTransform(progress, (p) => {
    const raw = (p * 4 + offset) % 1;
    return raw < 0 ? raw + 1 : raw;
  });

  const scale = useTransform(phase, (t) => 0.18 + Math.pow(t, 1.5) * 2.5);
  const opacity = useTransform(phase, [0, 0.18, 0.65, 1], [0, 0.55, 0.4, 0]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scale, opacity }}
      className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#171717]/15 will-change-transform"
    />
  );
}

interface DepthLayerProps {
  progress: MotionValue<number>;
  center: number;
  isFirst?: boolean;
  isLast?: boolean;
  active: boolean;
  children: ReactNode;
}

/**
 * Overlapping Z-axis chapter:
 * Distant preview (scale 0.45, blurred) -> sharp focus (scale 1) -> rushes past camera (scale 1.75).
 */
function DepthLayer({
  progress,
  center,
  isFirst = false,
  isLast = false,
  active,
  children,
}: DepthLayerProps) {
  // Smooth continuous Z-distance relative to this chapter's focal point
  // -1 = far behind camera, 0 = locked in sharp focus, +1 = zoomed past camera
  const rel = useTransform(progress, (p) => (p - center) / 0.25);

  const opacity = useTransform(rel, (r) => {
    if (isFirst && r <= 0) return 1;
    if (isLast && r >= 0) return 1;
    if (r <= -1.25 || r >= 0.95) return 0;
    if (r < -0.22) {
      // Smoothly emerge from faint preview in the background
      return Math.max(0, 1 - (Math.abs(r) - 0.22) / 0.9);
    }
    if (r > 0.22) {
      // Rush past and fade out cleanly
      return Math.max(0, 1 - (r - 0.22) / 0.68);
    }
    return 1;
  });

  const scale = useTransform(rel, (r) => {
    if (isFirst && r <= 0) return 1;
    if (isLast && r >= 0) return 1;
    if (r < 0) return 1 + r * 0.46; // 0.45 far away -> 1.0 sharp focus
    return 1 + Math.pow(r, 1.15) * 0.82; // 1.0 -> 1.82 rushing past viewer
  });

  const y = useTransform(rel, (r) => {
    if (isFirst && r <= 0) return 0;
    if (isLast && r >= 0) return 0;
    return r * -38;
  });

  const blurPx = useTransform(rel, (r) => {
    if (isFirst && r <= 0) return 0;
    if (isLast && r >= 0) return 0;
    const dist = Math.abs(r);
    if (dist <= 0.22) return 0;
    return Math.min(10, ((dist - 0.22) / 0.72) * 10);
  });

  const filter = useTransform(blurPx, (v) =>
    v <= 0.15 ? "none" : `blur(${v.toFixed(1)}px)`
  );

  // Layer stacking so closer chapter always renders above distant one
  const zIndex = useTransform(rel, (r) => {
    if (r > 0.85 || r < -1.1) return 1;
    return Math.round(20 + r * 8);
  });

  return (
    <motion.div
      style={{
        opacity,
        scale,
        y,
        filter,
        zIndex,
        pointerEvents: active ? "auto" : "none",
      }}
      className="absolute inset-0 flex items-center justify-center px-6 pt-[72px] pb-8 will-change-transform md:px-10 lg:px-14"
      aria-hidden={!active}
    >
      <div className="w-full max-w-[980px] xl:max-w-6xl">{children}</div>
    </motion.div>
  );
}

/**
 * Ambient depth-traveling squircle particle rushing along outer viewport edges.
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
  size = 48,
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
  const phase = useTransform(progress, (p) => {
    const raw = (p * 3.8 + offset) % 1;
    return raw < 0 ? raw + 1 : raw;
  });

  const x = useTransform(phase, (t) => `${baseX + dirX * Math.pow(t, 1.35) * 26}vw`);
  const y = useTransform(phase, (t) => `${baseY + dirY * Math.pow(t, 1.35) * 24}vh`);
  const scale = useTransform(phase, [0, 0.5, 1], [0.45, 0.92, 1.4]);
  const opacity = useTransform(phase, [0, 0.2, 0.65, 0.96, 1], [0, 0.45, 0.52, 0.08, 0]);
  const blur = useTransform(phase, [0, 0.35, 0.72, 1], [4, 1, 0.5, 4]);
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
      className="pointer-events-none absolute z-0 flex items-center justify-center rounded-[16px] shadow-[0_14px_30px_-10px_rgba(23,23,23,0.18)] ring-1 ring-black/[0.05] will-change-transform"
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
  const [depthPct, setDepthPct] = useState(0);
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

  // Snappy inertial camera spring — responds visibly on every wheel notch
  const progress = useSpring(scrollYProgress, {
    stiffness: 155,
    damping: 24,
    mass: 0.25,
  });

  // Warm stone -> sunlit sand shift across the Z-axis flight
  const bgGradient = useTransform(
    progress,
    [0, 0.35, 0.7, 1],
    [
      "linear-gradient(180deg, #dfded7 0%, #eae5d8 100%)",
      "linear-gradient(180deg, #e5e2d9 0%, #eee6d0 100%)",
      "linear-gradient(180deg, #eae4d5 0%, #f2e7ca 100%)",
      "linear-gradient(180deg, #efe6cf 0%, #f6eac6 100%)",
    ]
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const px = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const py = useSpring(mouseY, { stiffness: 100, damping: 20 });
  const cloudX = useTransform(px, [-1, 1], [-22, 22]);
  const cloudY = useTransform(py, [-1, 1], [-14, 14]);
  const nearX = useTransform(px, [-1, 1], [-18, 18]);
  const nearY = useTransform(py, [-1, 1], [-14, 14]);
  const midX = useTransform(px, [-1, 1], [-10, 10]);
  const midY = useTransform(py, [-1, 1], [-8, 8]);
  const farX = useTransform(px, [-1, 1], [12, -12]);
  const farY = useTransform(py, [-1, 1], [8, -8]);

  useMotionValueEvent(progress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setDepthPct(Math.round(clamped * 100));
    if (clamped < 0.125) setActiveIdx(0);
    else if (clamped < 0.375) setActiveIdx(1);
    else if (clamped < 0.625) setActiveIdx(2);
    else if (clamped < 0.875) setActiveIdx(3);
    else setActiveIdx(4);
  });

  const scrollToChapter = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetTop = el.offsetTop + maxScroll * CHAPTERS[idx].target;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHashJump = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const idx = CHAPTERS.findIndex((c) => c.id === hash);
      if (idx !== -1 && window.innerWidth >= 640) {
        window.setTimeout(() => scrollToChapter(idx), 60);
      }
    };

    const handleCustomJump = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      const idx = CHAPTERS.findIndex((c) => c.id === detail);
      if (idx !== -1 && window.innerWidth >= 640) {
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
      {/* PHONE ONLY (< 640px): Clean linear unpinned scroll layout */}
      <div className="sm:hidden">{fallback}</div>

      {/* TABLET, SPLIT-PANE & DESKTOP (>= 640px): Full 3D Z-Axis Travelling Scroll Flight */}
      <div
        ref={trackRef}
        className="relative hidden h-[420vh] sm:block"
        onMouseMove={(e) => {
          mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
          mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
        }}
      >
        <div
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ perspective: "1200px" }}
        >
          {/* Warm-stone sunlit backdrop */}
          <motion.div
            aria-hidden="true"
            style={{ background: bgGradient }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Continuous forward-expanding depth tunnel rings */}
          <DepthTunnelRing progress={progress} offset={0} />
          <DepthTunnelRing progress={progress} offset={0.33} />
          <DepthTunnelRing progress={progress} offset={0.66} />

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

          {/* Outer-perimeter depth-travelling squircle icons */}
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

          {/* Bottom-left live depth HUD pill */}
          <div className="pointer-events-none fixed bottom-5 left-5 z-40 sm:bottom-6 sm:left-6">
            <div className="hud-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10.5px] font-medium text-[#171717] tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-[#171717]" />
              <span>{CHAPTERS[activeIdx].label.toUpperCase()}</span>
              <span className="text-[#171717]/35">·</span>
              <span className="text-[#171717]/60">{depthPct}%</span>
            </div>
          </div>

          {/* RIGHT-EDGE INTERACTIVE CHAPTER DOT RAIL */}
          <nav
            className="fixed top-1/2 right-4 z-40 flex -translate-y-1/2 flex-col items-end gap-3.5 lg:right-6"
            aria-label="Scroll journey chapters"
          >
            {CHAPTERS.map((ch, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  className="group flex cursor-pointer items-center gap-2"
                  aria-label={`Fly to ${ch.label}`}
                >
                  <span
                    className={`hidden rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-[#171717] uppercase shadow-sm transition-all duration-200 md:inline-block ${
                      isActive
                        ? "translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        : "translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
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
            center={0}
            isFirst
            active={activeIdx === 0}
          >
            <div className="relative mx-auto max-w-5xl py-10 text-center">
              {/* Prominent interactive hero squircle icons that zoom past with Chapter 0 */}
              <div className="pointer-events-none absolute inset-0 -mx-6 -my-12 hidden sm:block" aria-hidden="true">
                {/* Top-left: Python / Terminal */}
                <motion.button
                  type="button"
                  onClick={() => scrollToChapter(2)}
                  tabIndex={-1}
                  title="Python & Programming"
                  style={{ x: nearX, y: nearY }}
                  initial={{ opacity: 0, scale: 0.55, rotate: -14 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="float-a pointer-events-auto absolute top-[6%] left-[2%] flex h-15 w-15 cursor-pointer items-center justify-center rounded-[20px] bg-[#171717] text-white shadow-[0_18px_38px_-10px_rgba(23,23,23,0.34)] transition-transform duration-200 hover:scale-110 hover:-rotate-6 active:scale-95 lg:top-[8%] lg:left-[4%] lg:h-17 lg:w-17"
                >
                  <Terminal className="h-7 w-7" />
                </motion.button>

                {/* Top-right: React / CPU */}
                <motion.button
                  type="button"
                  onClick={() => scrollToChapter(2)}
                  tabIndex={-1}
                  title="React & Web Development"
                  style={{ x: midX, y: midY }}
                  initial={{ opacity: 0, scale: 0.55, rotate: 14 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.28, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="float-b pointer-events-auto absolute top-[10%] right-[2%] flex h-14 w-14 cursor-pointer items-center justify-center rounded-[19px] bg-[#d9f7fa] text-[#0e7490] shadow-[0_16px_34px_-12px_rgba(23,23,23,0.2)] ring-1 ring-black/[0.06] transition-transform duration-200 hover:scale-110 hover:rotate-6 active:scale-95 lg:top-[12%] lg:right-[5%] lg:h-16 lg:w-16"
                >
                  <Cpu className="h-7 w-7" />
                </motion.button>

                {/* Bottom-left: ML / Brain */}
                <motion.button
                  type="button"
                  onClick={() => scrollToChapter(1)}
                  tabIndex={-1}
                  title="ML & Transformers"
                  style={{ x: midX, y: midY }}
                  initial={{ opacity: 0, scale: 0.55, rotate: 12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.36, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="float-b pointer-events-auto absolute bottom-[6%] left-[5%] flex h-14 w-14 cursor-pointer items-center justify-center rounded-[19px] bg-[#ffe0cf] text-[#9a3412] shadow-[0_16px_34px_-12px_rgba(23,23,23,0.22)] ring-1 ring-black/[0.06] transition-transform duration-200 hover:scale-110 hover:-rotate-6 active:scale-95 lg:bottom-[8%] lg:left-[8%] lg:h-16 lg:w-16"
                >
                  <Brain className="h-7 w-7" />
                </motion.button>

                {/* Bottom-right: Figma */}
                <motion.button
                  type="button"
                  onClick={() => scrollToChapter(2)}
                  tabIndex={-1}
                  title="Figma & UI/UX"
                  style={{ x: nearX, y: nearY }}
                  initial={{ opacity: 0, scale: 0.55, rotate: -12 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.44, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="float-a pointer-events-auto absolute right-[4%] bottom-[8%] flex h-15 w-15 cursor-pointer items-center justify-center rounded-[20px] bg-white text-[#171717] shadow-[0_18px_36px_-12px_rgba(23,23,23,0.24)] ring-1 ring-black/[0.07] transition-transform duration-200 hover:scale-110 hover:rotate-6 active:scale-95 lg:right-[8%] lg:bottom-[10%] lg:h-17 lg:w-17"
                >
                  <Figma className="h-7 w-7" />
                </motion.button>

                {/* Secondary softly blurred depth squircles */}
                <motion.div
                  style={{ x: farX, y: farY }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute top-[46%] left-[-2%] flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#d1fae5] text-[#065f46] shadow-md blur-[1px] lg:left-[1%]"
                >
                  <Database className="h-5 w-5" />
                </motion.div>

                <motion.div
                  style={{ x: farX, y: farY }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.88 }}
                  transition={{ delay: 0.56, duration: 0.8 }}
                  className="absolute top-[44%] right-[-2%] flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#fef9c3] text-[#854d0e] shadow-md blur-[1px] lg:right-[1%]"
                >
                  <Sparkles className="h-5 w-5" />
                </motion.div>

                <motion.div
                  style={{ x: farX, y: midY }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.72 }}
                  transition={{ delay: 0.62, duration: 0.8 }}
                  className="absolute top-[-4%] left-[21%] hidden h-10 w-10 items-center justify-center rounded-[13px] bg-white/90 text-[#171717]/75 shadow-sm blur-[1.5px] lg:flex"
                >
                  <Zap className="h-4 w-4" />
                </motion.div>

                <motion.div
                  style={{ x: farX, y: midY }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.72 }}
                  transition={{ delay: 0.68, duration: 0.8 }}
                  className="absolute right-[21%] bottom-[-2%] hidden h-11 w-11 items-center justify-center rounded-[14px] bg-white/90 text-[#171717]/75 shadow-sm blur-[1.5px] lg:flex"
                >
                  <Container className="h-4 w-4" />
                </motion.div>
              </div>

              <div className="relative z-10 mx-auto max-w-3xl">
                {/* Interactive React Bits TechText for Name ONLY, above all content */}
                <div className="mx-auto mb-1 h-[120px] w-full max-w-[660px] md:h-[148px] lg:h-[168px]">
                  <TechText
                    text={SITE_CONFIG.name}
                    fontWeight={600}
                    fontSize={140}
                    letterSpacing={-0.05}
                    color="#171717"
                    accentColor="#171717"
                    reveal="letter"
                    dashLength={4}
                    dashGap={2}
                    specks={15}
                    intro="type"
                    introDuration={1.3}
                    clickKick
                    draggable
                    guides={false}
                    sweep
                  />
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl leading-[1.15] font-bold tracking-[-0.03em] text-[#171717] md:text-3xl lg:text-[38px]"
                >
                  Building useful web &amp; AI.
                </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-5 max-w-xl text-base leading-relaxed md:text-[18px]"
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
                className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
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
                className="mx-auto mt-12 flex cursor-pointer flex-col items-center gap-1 text-[11px] font-medium tracking-wide text-[#171717]/55 transition-colors hover:text-[#171717]"
              >
                <span>Scroll to fly through</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
              </div>
            </div>
          </DepthLayer>

          {/* CHAPTER 1: SELECTED WORK */}
          <DepthLayer
            progress={progress}
            center={0.25}
            active={activeIdx === 1}
          >
            <div>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-lg space-y-1.5">
                  <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    01 / Selected Work
                  </div>
                  <h2 className="text-3xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] lg:text-4xl xl:text-5xl">
                    Featured projects
                  </h2>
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

              <motion.div layout className="mt-6 grid grid-cols-2 gap-4 lg:gap-6">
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
                          className="spatial-dark-card group flex h-full flex-col justify-between overflow-hidden rounded-[20px] p-3.5 text-white lg:p-4"
                        >
                          <div className="overflow-hidden rounded-[12px] border border-white/10 bg-[#0b0c0e]">
                            <ProjectPreview
                              variant={project.preview}
                              className="h-[180px] border-b-0 transition-transform duration-500 ease-out group-hover:scale-[1.03] lg:h-[218px]"
                            />
                          </div>

                          <div className="mt-3.5 px-1 pb-0.5">
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-white/55">
                              <span>
                                {project.category} · {project.year}
                              </span>
                              {project.status && (
                                <span
                                  className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[9.5px] font-medium ${
                                    project.status === "Completed"
                                      ? "bg-emerald-400/15 text-emerald-300"
                                      : "bg-amber-300/15 text-amber-200"
                                  }`}
                                >
                                  {project.status}
                                </span>
                              )}
                            </div>

                            <div className="mt-1.5 flex items-start justify-between gap-2">
                              <h3 className="text-lg leading-tight font-semibold tracking-[-0.02em] text-white lg:text-xl">
                                {project.title}
                              </h3>
                              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-white/55 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                            </div>

                            <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-white/68">
                              {project.tagline}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1 border-t border-white/10 pt-2.5">
                              {project.stack.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[9.5px] text-white/80"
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

              <div className="mt-4 flex justify-end">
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
            center={0.5}
            active={activeIdx === 2}
          >
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    02 / Capabilities &amp; Stack
                  </div>
                  <h2 className="text-3xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] lg:text-4xl xl:text-5xl">
                    {totalSkills} tools across 6 crafts
                  </h2>
                </div>
                <p className="hidden max-w-xs text-right text-xs leading-relaxed text-[var(--fg-muted)] lg:block">
                  From Python backends &amp; ML transformers to React, Supabase,
                  Docker &amp; Figma UI/UX.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-3.5">
                {SKILL_GROUPS.map((group) => {
                  const tint = PASTEL_ICON_BG[group.iconKey];
                  return (
                    <div
                      key={group.title}
                      className="flex flex-col rounded-[18px] border border-black/[0.06] bg-white/92 p-3.5 shadow-[0_12px_28px_-20px_rgba(23,23,23,0.18)] backdrop-blur-sm lg:p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            style={{ backgroundColor: tint.bg }}
                            className="flex h-8 w-8 items-center justify-center rounded-[10px]"
                          >
                            <CategoryIcon iconKey={group.iconKey} color={tint.fg} />
                          </span>
                          <div>
                            <h3 className="text-xs font-semibold tracking-tight text-[#171717] lg:text-sm">
                              {group.title}
                            </h3>
                            <span className="font-mono text-[9px] text-[#171717]/45 tabular-nums">
                              {group.skills.length} skills
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] text-[#171717]/35">
                          {group.index}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-1 border-t border-black/[0.06] pt-2.5 lg:gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-1 rounded-md border border-black/[0.07] bg-[#f5f3ee] px-1.5 py-0.5 text-[10.5px] font-medium text-[#171717] lg:px-2 lg:py-1 lg:text-[11px]"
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
            center={0.75}
            active={activeIdx === 3}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    03 / Experience &amp; Education
                  </div>
                  <h2 className="text-3xl leading-[1.05] font-bold tracking-[-0.035em] text-[#171717] lg:text-4xl xl:text-5xl">
                    Where I&apos;ve learned &amp; shipped
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-3.5 py-1.5 text-center shadow-sm">
                    <div className="text-lg font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={Number(EDUCATION.scoreValue)} decimals={2} />
                    </div>
                    <div className="font-mono text-[9px] text-[var(--fg-subtle)] uppercase">
                      CGPA
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-3.5 py-1.5 text-center shadow-sm">
                    <div className="text-lg font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={EXPERIENCE.length} padStart={2} />
                    </div>
                    <div className="font-mono text-[9px] text-[var(--fg-subtle)] uppercase">
                      Interns
                    </div>
                  </div>
                  <div className="rounded-2xl border border-black/[0.06] bg-white/92 px-3.5 py-1.5 text-center shadow-sm">
                    <div className="text-lg font-bold tracking-tight text-[#171717] tabular-nums">
                      <AnimatedCounter value={totalSkills} />
                    </div>
                    <div className="font-mono text-[9px] text-[var(--fg-subtle)] uppercase">
                      Skills
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-black/[0.06] bg-white/95 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm">
                <div className="divide-y divide-black/[0.07]">
                  {EXPERIENCE.map((item) => (
                    <div
                      key={item.company}
                      className="grid grid-cols-[160px_1fr_140px] items-start gap-4 px-5 py-4 lg:grid-cols-[200px_1fr_165px] lg:gap-6 lg:px-7"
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
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {item.highlights.map((b) => (
                            <span
                              key={b}
                              className="rounded bg-[#f3f0e9] px-2 py-0.5 text-[10px] text-[#171717]/75"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-right font-mono text-[10.5px] text-[var(--fg-subtle)] tabular-nums">
                        <div>{item.period}</div>
                        <div className="mt-0.5 text-[9.5px]">{item.duration}</div>
                      </div>
                    </div>
                  ))}

                  <div className="grid grid-cols-[160px_1fr_140px] items-center gap-4 px-5 py-4 lg:grid-cols-[200px_1fr_165px] lg:gap-6 lg:px-7">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f3e8cc] text-[#171717]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#171717]">
                          B.Tech
                        </div>
                        <div className="text-[10.5px] text-[var(--fg-muted)]">
                          AI &amp; Data Science
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-medium text-[#171717]">
                      {EDUCATION.degree} — {EDUCATION.field}
                    </div>

                    <div className="text-right">
                      <span className="inline-flex rounded-full bg-[#171717] px-3 py-1 font-mono text-[10.5px] font-semibold text-white tabular-nums">
                        {EDUCATION.scoreLabel} {EDUCATION.scoreValue}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-black/[0.07] bg-[#faf8f3] px-5 py-2.5 lg:px-7">
                  <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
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
            center={1}
            isLast
            active={activeIdx === 4}
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 lg:gap-10">
                <div className="space-y-4 md:col-span-5">
                  <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#171717]/50 uppercase">
                    04 / Contact
                  </div>
                  <h2 className="text-3xl leading-[1.03] font-bold tracking-[-0.04em] text-[#171717] lg:text-5xl">
                    Let&apos;s build something together.
                  </h2>
                  <p className="text-xs leading-relaxed lg:text-sm">
                    <span className="font-medium text-[#171717]">
                      Open to internships and full-stack / AI roles.
                    </span>{" "}
                    <span className="text-[var(--fg-muted)]">
                      Send a note or reach out directly via email.
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <SlideButton href={`mailto:${SITE_CONFIG.email}`}>
                      <Mail className="h-4 w-4" />
                      Send an email
                    </SlideButton>
                    <CopyEmailButton className="rounded-[15px]" />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-black/[0.08] pt-3 text-xs font-medium text-[#171717]/75">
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

                <div className="md:col-span-7">
                  <div className="rounded-[20px] border border-black/[0.06] bg-white/95 p-5 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm lg:p-6">
                    {submitted ? (
                      <div className="flex flex-col items-start gap-3 py-6">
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
                      <form onSubmit={handleSubmit} noValidate className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <label className="block space-y-1">
                            <span className="font-mono text-[10px] text-[var(--fg-subtle)] uppercase">
                              Name
                            </span>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Alex Rivera"
                              className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3 py-2 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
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
                              className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3 py-2 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
                            />
                          </label>
                        </div>

                        <label className="block space-y-1">
                          <span className="font-mono text-[10px] text-[var(--fg-subtle)] uppercase">
                            Message
                          </span>
                          <textarea
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell me about the role, internship, or project you have in mind..."
                            className="w-full resize-none rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-3 py-2 text-sm leading-relaxed text-[#171717] placeholder:text-[#171717]/35 focus:border-[#171717] focus:bg-white focus:outline-none"
                          />
                        </label>

                        {error && (
                          <p className="font-mono text-xs text-red-700" role="alert">
                            {error}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <span className="font-mono text-[10px] text-[var(--fg-subtle)]">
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

              <div className="flex items-center justify-between border-t border-black/[0.08] pt-3.5 font-mono text-[10.5px] text-[var(--fg-subtle)]">
                <span>
                  © {new Date().getFullYear()} {SITE_CONFIG.name} ·{" "}
                  {SITE_CONFIG.location} · <LiveClock compact />
                </span>
                <button
                  type="button"
                  onClick={() => scrollToChapter(0)}
                  className="hud-pill cursor-pointer rounded-full px-3.5 py-1 text-[10.5px] font-medium text-[#171717]"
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
