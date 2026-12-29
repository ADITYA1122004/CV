"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface CopyEmailButtonProps {
  variant?: "default" | "subtle" | "inline";
  className?: string;
}

export function CopyEmailButton({
  variant = "default",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_CONFIG.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`group inline-flex cursor-pointer items-center gap-2 font-mono text-sm text-[#171717]/75 transition-colors hover:text-[#171717] ${className}`}
        aria-label={`Copy ${SITE_CONFIG.email}`}
      >
        <span>{copied ? "Copied to clipboard" : SITE_CONFIG.email}</span>
        {copied ? (
          <Check className="h-3.5 w-3.5 text-emerald-700" />
        ) : (
          <Copy className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`hud-pill inline-flex h-[50px] cursor-pointer items-center justify-center gap-2 rounded-[15px] px-5 text-sm font-medium text-[#171717] transition-transform hover:scale-[1.02] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-700" />
          <span>Email copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[#171717]/55" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
