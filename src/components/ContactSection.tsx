"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Reveal } from "@/components/Reveal";
import { SlideButton } from "@/components/SlideButton";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill out your name, email, and a short message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    // Replace with a POST request to /api/contact (e.g. Resend or Formspree) when deploying
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2 className="text-4xl leading-[1.04] font-bold tracking-[-0.035em] text-[#171717] sm:text-5xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed">
              <span className="font-medium text-[#171717]">
                Open to internships and full-stack / AI roles.
              </span>{" "}
              <span className="text-[var(--fg-muted)]">
                Send a note here or reach out directly via email.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <SlideButton href={`mailto:${SITE_CONFIG.email}`}>
                <Mail className="h-4 w-4" />
                Send an email
              </SlideButton>
              <CopyEmailButton className="rounded-[15px]" />
            </div>
          </div>

          <div className="mt-10 border-t border-black/[0.08] pt-6">
            <div className="font-mono text-[11px] tracking-wider text-[var(--fg-subtle)] uppercase">
              Direct email
            </div>
            <div className="mt-2">
              <CopyEmailButton variant="inline" />
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#171717]/75 transition-colors hover:text-[#171717]"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="rounded-[22px] border border-black/[0.06] bg-white/92 p-6 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.18)] backdrop-blur-sm sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 py-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#171717] text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-[#171717]">
                    Message drafted — thanks, {name.trim().split(" ")[0]}.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
                    This portfolio is currently using client-side demo mode. Wire
                    up an email endpoint in{" "}
                    <code className="rounded bg-[#f2efe8] px-1.5 py-0.5 font-mono text-xs text-[#171717]">
                      ContactSection.tsx
                    </code>{" "}
                    (e.g., Resend or Formspree) to receive submissions directly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-2 cursor-pointer rounded-xl bg-[#efede7] px-4 py-2 text-xs font-medium text-[#171717] transition-colors hover:bg-[#e5e2da]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-black/[0.07] pb-4">
                  <span className="text-sm font-semibold text-[#171717]">
                    Send a quick message
                  </span>
                  <span className="font-mono text-[11px] text-[var(--fg-subtle)]">
                    Demo form
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] text-[var(--fg-subtle)] uppercase">
                      Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 transition-colors focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] text-[var(--fg-subtle)] uppercase">
                      Email
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 transition-colors focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-[var(--fg-subtle)] uppercase">
                    Message
                  </span>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, internship, or project you have in mind..."
                    className="w-full resize-y rounded-xl border border-black/[0.09] bg-[#f7f5f0] px-4 py-3 text-sm leading-relaxed text-[#171717] placeholder:text-[#171717]/35 transition-colors focus:border-[#171717] focus:bg-white focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="font-mono text-xs text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-mono text-[11px] text-[var(--fg-subtle)]">
                    Connect Resend or Formspree before launch.
                  </p>
                  <SlideButton type="submit">
                    Send message
                    <Send className="h-4 w-4" />
                  </SlideButton>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
