"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Brain,
  ChevronDown,
  Container,
  Cpu,
  Database,
  Figma,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { EDUCATION, SITE_CONFIG } from "@/data/portfolio";
import { SlideButton } from "@/components/SlideButton";
import TechText from "@/components/TechText";

const CHAPTERS = [
  { id: "intro", label: "Start" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState("intro");

  // Scroll-driven depth exit on hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
  });

  const heroY = useTransform(smoothScroll, [0, 1], [0, -70]);
  const heroScale = useTransform(smoothScroll, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.78], [1, 0]);

  const scatterLeft = useTransform(smoothScroll, [0, 1], [0, -90]);
  const scatterRight = useTransform(smoothScroll, [0, 1], [0, 90]);
  const scatterUp = useTransform(smoothScroll, [0, 1], [0, -65]);
  const scatterDown = useTransform(smoothScroll, [0, 1], [0, 55]);

  // Cursor-tracking spatial parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 120, damping: 22 });
  const pointerY = useSpring(rawY, { stiffness: 120, damping: 22 });

  const depthNearX = useTransform(pointerX, [-1, 1], [-18, 18]);
  const depthNearY = useTransform(pointerY, [-1, 1], [-14, 14]);
  const depthMidX = useTransform(pointerX, [-1, 1], [-10, 10]);
  const depthMidY = useTransform(pointerY, [-1, 1], [-8, 8]);
  const depthFarX = useTransform(pointerX, [-1, 1], [12, -12]);
  const depthFarY = useTransform(pointerY, [-1, 1], [8, -8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "intro";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= scrollPos) {
          current = ch.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="intro"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      {/* Subtle translucent organic clouds breathing in background depth */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: depthFarX, y: depthFarY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="spatial-cloud pointer-events-none absolute top-[14%] left-[4%] h-56 w-80 rounded-full"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.8, 1, 0.8] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="spatial-cloud pointer-events-none absolute right-[5%] bottom-[16%] h-64 w-96 rounded-full"
      />
      <div
        className="spatial-halo pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Right-edge spatial dot pagination rail */}
      <nav
        className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 lg:flex"
        aria-label="Page sections"
      >
        {CHAPTERS.map((ch) => {
          const isActive = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2.5"
              aria-label={ch.label}
            >
              <span
                className={`font-mono text-[10px] tracking-wider uppercase transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-[#171717] opacity-90"
                    : "translate-x-1 text-[#171717]/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <motion.span
                layout
                animate={{
                  scale: isActive ? 1.2 : 1,
                }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className={`block rounded-full transition-colors ${
                  isActive
                    ? "h-2.5 w-2.5 bg-[#171717]"
                    : "h-1.5 w-1.5 bg-[#171717]/25 group-hover:bg-[#171717]/60"
                }`}
              />
            </a>
          );
        })}
      </nav>

      {/* Orbiting depth-of-field squircle app icons with mouse parallax + scroll scatter */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1320px] md:block"
        aria-hidden="true"
      >
        {/* Top-left: Python / Terminal */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: scatterLeft, y: scatterUp }
          }
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: HERO_EASE }}
          className="absolute top-[20%] left-[8%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: depthNearX, y: depthNearY }}>
            <Link
              href="/#skills"
              tabIndex={-1}
              className="float-a pointer-events-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#171717] text-white shadow-[0_18px_36px_-10px_rgba(23,23,23,0.3)] transition-transform duration-200 hover:scale-110 hover:-rotate-6 active:scale-95"
            >
              <Terminal className="h-7 w-7" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Top-right: React / CPU */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: scatterRight, y: scatterUp }
          }
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, rotate: 14 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.34, duration: 0.7, ease: HERO_EASE }}
          className="absolute top-[24%] right-[10%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}>
            <Link
              href="/#skills"
              tabIndex={-1}
              className="float-b pointer-events-auto flex h-15 w-15 items-center justify-center rounded-[19px] bg-[#d9f7fa] text-[#0f172a] shadow-[0_16px_34px_-12px_rgba(23,23,23,0.18)] ring-1 ring-black/[0.06] transition-transform duration-200 hover:scale-110 hover:rotate-6 active:scale-95"
            >
              <Cpu className="h-7 w-7" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom-left: ML / Brain */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: scatterLeft, y: scatterDown }
          }
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, rotate: 12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.42, duration: 0.7, ease: HERO_EASE }}
          className="absolute bottom-[22%] left-[12%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: depthMidX, y: depthMidY }}>
            <Link
              href="/work/document-summarizer-suspicious-activity-detection"
              tabIndex={-1}
              className="float-b pointer-events-auto flex h-15 w-15 items-center justify-center rounded-[19px] bg-[#ffe0cf] text-[#7c2d12] shadow-[0_16px_34px_-12px_rgba(23,23,23,0.2)] ring-1 ring-black/[0.06] transition-transform duration-200 hover:scale-110 hover:-rotate-6 active:scale-95"
            >
              <Brain className="h-7 w-7" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom-right: Figma */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { x: scatterRight, y: scatterDown }
          }
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.6, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: HERO_EASE }}
          className="absolute right-[13%] bottom-[20%]"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: depthNearX, y: depthNearY }}>
            <Link
              href="/#skills"
              tabIndex={-1}
              className="float-a pointer-events-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#ffffff] text-[#171717] shadow-[0_18px_36px_-12px_rgba(23,23,23,0.22)] ring-1 ring-black/[0.07] transition-transform duration-200 hover:scale-110 hover:rotate-6 active:scale-95"
            >
              <Figma className="h-7 w-7" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Softly blurred distant squircles drifting opposite direction */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: depthFarX, y: depthFarY }}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 0.55, duration: 0.9 }}
          className="absolute top-[46%] left-[4%] flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#c5f0ed]/85 text-[#134e4a] blur-[1.5px] shadow-md"
        >
          <Database className="h-5 w-5" />
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { x: depthFarX, y: depthFarY }}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.62, duration: 0.9 }}
          className="absolute top-[44%] right-[4%] flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#fef9c3]/90 text-[#713f12] blur-[1.5px] shadow-md"
        >
          <Sparkles className="h-5 w-5" />
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { x: depthFarX, y: depthMidY }}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 0.68, duration: 0.9 }}
          className="absolute top-[14%] left-[27%] flex h-10 w-10 items-center justify-center rounded-[12px] bg-white/80 text-[#171717]/70 blur-[2px] shadow-sm"
        >
          <Zap className="h-4 w-4" />
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { x: depthFarX, y: depthMidY }}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.65 }}
          transition={{ delay: 0.74, duration: 0.9 }}
          className="absolute right-[26%] bottom-[13%] flex h-11 w-11 items-center justify-center rounded-[13px] bg-white/80 text-[#171717]/70 blur-[2px] shadow-sm"
        >
          <Container className="h-4 w-4" />
        </motion.div>
      </div>

      {/* Centered spatial hero stack with masked headline reveal + scroll zoom exit */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: heroY, scale: heroScale, opacity: heroOpacity }
        }
        className="relative z-10 mx-auto max-w-3xl text-center will-change-transform"
      >
        {/* Interactive React Bits TechText for Name ONLY, above content */}
        <div className="mx-auto mb-1 h-[96px] w-full max-w-[540px] sm:h-[132px]">
          <TechText
            text={SITE_CONFIG.name}
            fontWeight={600}
            fontSize={132}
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, delay: 0.16, ease: HERO_EASE }}
          className="text-2xl leading-[1.15] font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl"
        >
          Building useful web &amp; AI.
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: HERO_EASE }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-[19px]"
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.58, delay: 0.38, ease: HERO_EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <SlideButton href="#work">Explore work</SlideButton>
          <Link
            href="/about"
            className="hud-pill inline-flex h-[50px] items-center rounded-[15px] px-6 text-[15px] font-medium text-[#171717] transition-transform hover:scale-[1.03] active:scale-[0.97]"
          >
            About me
          </Link>
        </motion.div>
      </motion.div>

      {/* Minimal bottom-center scroll cue */}
      <motion.a
        href="#work"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.72, duration: 0.6, ease: HERO_EASE }}
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-medium tracking-wide text-[#171717]/50 transition-colors hover:text-[#171717]"
        aria-label="Scroll to projects"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
