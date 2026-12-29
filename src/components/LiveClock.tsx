"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

export function LiveClock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        return new Intl.DateTimeFormat("en-GB", {
          timeZone: SITE_CONFIG.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: compact ? undefined : "2-digit",
          hour12: false,
        }).format(now);
      } catch {
        return "--:--";
      }
    };

    setTime(format());
    const id = window.setInterval(() => setTime(format()), compact ? 15000 : 1000);
    return () => window.clearInterval(id);
  }, [compact]);

  return (
    <span className="font-mono tabular-nums">
      {time}{" "}
      <span className="text-[var(--fg-subtle)]">{SITE_CONFIG.timezoneLabel}</span>
    </span>
  );
}
