"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Globe,
  Home,
  LayoutGrid,
  Mail,
  MessageSquare,
  Search,
  User,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const MENU_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/work", label: "Directory", icon: LayoutGrid },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const openPalette = () => {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      {/* TOP LEFT: Floating expandable circular menu button */}
      <div className="fixed top-5 left-5 z-50 flex flex-col items-start gap-2.5 sm:top-6 sm:left-6">
        <motion.button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="hud-pill flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#171717]"
          aria-label={menuOpen ? "Close quick menu" : "Open quick menu"}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "globe"}
              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Globe className="h-4.5 w-4.5" />
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="hud-pill flex w-44 flex-col gap-1 rounded-2xl p-2 text-sm"
            >
              {MENU_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#171717] transition-colors hover:bg-black/[0.06]"
                    >
                      <Icon className="h-4 w-4 text-[#171717]/60" />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.button
                type="button"
                onClick={openPalette}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12, duration: 0.2 }}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-[#171717] transition-colors hover:bg-black/[0.06]"
              >
                <span className="flex items-center gap-2.5">
                  <Search className="h-4 w-4 text-[#171717]/60" />
                  Search
                </span>
                <kbd className="font-mono text-[10px] text-[#171717]/45">⌘K</kbd>
              </motion.button>

              <div className="my-1 h-px bg-black/[0.08]" />

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.16, duration: 0.2 }}
              >
                <Link
                  href="/#contact"
                  onClick={(e) => {
                    if (pathname === "/" && window.innerWidth >= 1024) {
                      e.preventDefault();
                      setMenuOpen(false);
                      window.dispatchEvent(
                        new CustomEvent("spatial-jump", { detail: "contact" })
                      );
                    }
                  }}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[#171717] transition-colors hover:bg-black/[0.06]"
                >
                  <Mail className="h-4 w-4 text-[#171717]/60" />
                  Contact
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* TOP CENTER: Compact floating white tracked wordmark pill */}
      <div className="pointer-events-none fixed inset-x-0 top-5 z-40 flex justify-center px-4 sm:top-6">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="pointer-events-auto"
        >
          <Link
            href="/"
            className="hud-pill inline-flex h-11 items-center rounded-full px-6 text-[13px] font-semibold tracking-[0.2em] text-[#171717] uppercase"
          >
            {SITE_CONFIG.name}
          </Link>
        </motion.div>
      </div>

      {/* TOP RIGHT: Floating circular 2x2 directory grid button */}
      <div className="fixed top-5 right-5 z-50 sm:top-6 sm:right-6">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: 90 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
        >
          <Link
            href={pathname === "/work" ? "/" : "/work"}
            className="hud-pill flex h-11 w-11 items-center justify-center rounded-full text-[#171717]"
            aria-label={pathname === "/work" ? "Return home" : "Open project directory"}
            title={pathname === "/work" ? "Home" : "Project directory"}
          >
            {pathname === "/work" ? (
              <Home className="h-4.5 w-4.5" />
            ) : (
              <LayoutGrid className="h-4.5 w-4.5" />
            )}
          </Link>
        </motion.div>
      </div>

      {/* BOTTOM RIGHT: Floating circular contact / message HUD button with subtle pulse */}
      <div className="fixed right-5 bottom-5 z-50 sm:right-6 sm:bottom-6">
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.35], opacity: [0.35, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full bg-[#171717]/20"
          />
        )}
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          <Link
            href="/#contact"
            onClick={(e) => {
              if (pathname === "/" && window.innerWidth >= 1024) {
                e.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("spatial-jump", { detail: "contact" })
                );
              }
            }}
            className="hud-pill relative flex h-12 w-12 items-center justify-center rounded-full text-[#171717]"
            aria-label="Go to contact section"
            title="Get in touch"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#171717] text-white">
              <MessageSquare className="h-3.5 w-3.5 fill-current" />
            </span>
          </Link>
        </motion.div>
      </div>
    </>
  );
}
