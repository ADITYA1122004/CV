"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileCode2,
  Home,
  Mail,
  Search,
  User,
} from "lucide-react";
import { ENGINEERING_NOTES, PROJECTS, SITE_CONFIG } from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  icon: "home" | "work" | "about" | "note" | "copy" | "external" | "contact";
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const closeAnd = (fn: () => void) => () => {
      setOpen(false);
      setQuery("");
      fn();
    };

    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        subtitle: "Overview & selected work",
        icon: "home",
        action: closeAnd(() => router.push("/")),
      },
      {
        id: "nav-work",
        group: "Navigation",
        label: "Selected Work",
        subtitle: "Browse all projects & case studies",
        icon: "work",
        action: closeAnd(() => router.push("/work")),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Skills & Stack",
        subtitle: "Categorized skills with icons",
        icon: "work",
        action: closeAnd(() => router.push("/#skills")),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "About",
        subtitle: "Background, principles & setup",
        icon: "about",
        action: closeAnd(() => router.push("/about")),
      },
      {
        id: "nav-notes",
        group: "Navigation",
        label: "Engineering Notes",
        subtitle: "Short essays & architecture notes",
        icon: "note",
        action: closeAnd(() => router.push("/notes")),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        subtitle: "Send a message or copy email",
        icon: "contact",
        action: closeAnd(() => router.push("/#contact")),
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "action-email",
        group: "Actions",
        label: copied ? "Email copied to clipboard" : `Copy ${SITE_CONFIG.email}`,
        subtitle: "Clipboard",
        icon: "copy",
        action: async () => {
          try {
            await navigator.clipboard.writeText(SITE_CONFIG.email);
          } catch {
            // noop
          }
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setOpen(false);
          }, 900);
        },
      },
      ...SITE_CONFIG.socials.map((s) => ({
        id: `social-${s.label}`,
        group: "Links",
        label: s.label,
        subtitle: s.href.replace("https://", ""),
        icon: "external" as const,
        action: closeAnd(() => window.open(s.href, "_blank", "noopener,noreferrer")),
      })),
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects",
      label: p.title,
      subtitle: `${p.category} · ${p.year}`,
      icon: "work",
      action: closeAnd(() => router.push(`/work/${p.slug}`)),
    }));

    const noteItems: CommandItem[] = ENGINEERING_NOTES.map((n) => ({
      id: `note-${n.slug}`,
      group: "Notes",
      label: n.title,
      subtitle: n.readTime,
      icon: "note",
      action: closeAnd(() => router.push(`/notes/${n.slug}`)),
    }));

    return [...navItems, ...projectItems, ...noteItems, ...actionItems];
  }, [router, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[selectedIndex]?.action();
    }
  };

  const renderIcon = (icon: CommandItem["icon"]) => {
    if (icon === "copy") {
      return copied ? (
        <Check className="h-4 w-4 text-[var(--status)]" />
      ) : (
        <Copy className="h-4 w-4 text-[var(--fg-subtle)]" />
      );
    }
    if (icon === "home") return <Home className="h-4 w-4 text-[var(--fg-subtle)]" />;
    if (icon === "about") return <User className="h-4 w-4 text-[var(--fg-subtle)]" />;
    if (icon === "work") return <FileCode2 className="h-4 w-4 text-[var(--fg-subtle)]" />;
    if (icon === "note") return <BookOpen className="h-4 w-4 text-[var(--fg-subtle)]" />;
    if (icon === "contact") return <Mail className="h-4 w-4 text-[var(--fg-subtle)]" />;
    return <ArrowUpRight className="h-4 w-4 text-[var(--fg-subtle)]" />;
  };

  let flatCursor = -1;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={handleListKeyDown}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-black/10 bg-white/95 text-[#171717] shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-black/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#171717]/40" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page, project, or action..."
                className="w-full bg-transparent text-sm text-[#171717] placeholder:text-[#171717]/40 focus:outline-none"
              />
              <kbd className="rounded border border-black/10 bg-[#f4f2ec] px-1.5 py-0.5 font-mono text-[10px] text-[#171717]/50">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="px-3 py-10 text-center text-sm text-[var(--fg-subtle)]">
                  No results matching “{query}”.
                </div>
              ) : (
                grouped.map(([group, groupItems]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-[var(--fg-subtle)] uppercase">
                      {group}
                    </div>
                    <div className="space-y-0.5">
                      {groupItems.map((item) => {
                        flatCursor += 1;
                        const currentIdx = flatCursor;
                        const active = currentIdx === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(currentIdx)}
                            onClick={item.action}
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                              active
                                ? "bg-black/[0.06] text-[#171717]"
                                : "text-[#171717]/70"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              {renderIcon(item.icon)}
                              <span className="truncate">{item.label}</span>
                            </div>
                            {item.subtitle && (
                              <span className="shrink-0 font-mono text-[11px] text-[var(--fg-subtle)]">
                                {item.subtitle}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-black/[0.08] bg-[#faf8f3] px-4 py-2 font-mono text-[10px] text-[#171717]/45">
              <span>↑↓ navigate · ↵ open</span>
              <span>⌘K toggle</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
