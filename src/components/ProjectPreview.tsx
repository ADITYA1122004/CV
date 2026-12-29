import type { PreviewVariant } from "@/data/portfolio";

interface ProjectPreviewProps {
  variant: PreviewVariant;
  className?: string;
}

export function ProjectPreview({
  variant,
  className = "",
}: ProjectPreviewProps) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0c0d0f] text-[#f4f4f5] select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0c0d0f] to-transparent" />

      <div className="relative h-full w-full p-4 sm:p-5">
        {variant === "stoictrack" && <StoicTrackPreview />}
        {variant === "doc-summarizer" && <DocSummarizerPreview />}
      </div>
    </div>
  );
}

function WindowBar({ title, right }: { title: string; right: string }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2 font-mono text-[10px] text-white/45">
      <div className="flex min-w-0 items-center gap-2">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300/90" />
        <span className="truncate text-white/75">{title}</span>
      </div>
      <span className="shrink-0 tabular-nums">{right}</span>
    </div>
  );
}

function StoicTrackPreview() {
  const days = [
    { label: "M", active: true },
    { label: "T", active: true },
    { label: "W", active: true },
    { label: "T", active: false },
    { label: "F", active: true },
    { label: "S", active: true },
    { label: "S", active: false },
  ];

  const blocks = [
    { title: "Training", meta: "Daily workout log" },
    { title: "Habits", meta: "Consistency streaks" },
    { title: "Recovery", meta: "Wellness check-ins" },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#141518] p-3.5 shadow-xl">
      <WindowBar title="stoictrack / overview" right="CONCEPT PREVIEW" />

      <div className="grid grid-cols-3 gap-2">
        {blocks.map((block, i) => (
          <div
            key={block.title}
            className={`rounded-lg border px-2.5 py-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 ${
              i === 0
                ? "border-amber-300/35 bg-amber-300/10"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            <div className="font-mono text-[9.5px] font-medium text-white">
              {block.title}
            </div>
            <div className="mt-1 text-[9px] leading-snug text-white/50">
              {block.meta}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-white/10 bg-[#0d0e10] p-2.5">
        <div className="mb-2 flex items-center justify-between font-mono text-[9px] text-white/45">
          <span>WEEKLY RHYTHM</span>
          <span className="text-amber-300">WIP</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <span
                className={`h-5 w-full rounded-[3px] border ${
                  day.active
                    ? "border-amber-300/40 bg-amber-300/75"
                    : "border-white/10 bg-white/[0.05]"
                }`}
              />
              <span className="font-mono text-[8.5px] text-white/45">
                {day.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DocSummarizerPreview() {
  const stages = [
    {
      step: "01",
      label: "Document Input",
      detail: "Text preprocessing & chunking",
      badge: "RAW",
      tone: "text-white/75 border-white/15 bg-white/[0.05]",
    },
    {
      step: "02",
      label: "T5-small Transformer",
      detail: "Hugging Face · abstractive summary",
      badge: "LLM",
      tone: "text-amber-200 border-amber-300/35 bg-amber-300/10",
    },
    {
      step: "03",
      label: "Random Forest Classifier",
      detail: "Suspicious activity risk scoring",
      badge: "ML",
      tone: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#141518] p-3.5 shadow-xl">
      <WindowBar title="rasa.ai / ml-llm-pipeline" right="PYTHON · HF" />

      <div className="space-y-1.5">
        {stages.map((stage) => (
          <div
            key={stage.step}
            className="grid grid-cols-[20px_1fr_auto] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 transition-colors group-hover:border-white/20"
          >
            <span className="font-mono text-[9px] text-white/45 tabular-nums">
              {stage.step}
            </span>
            <div className="min-w-0">
              <div className="truncate font-mono text-[9.5px] font-medium leading-tight text-white">
                {stage.label}
              </div>
              <div className="truncate text-[8.5px] leading-tight text-white/50">
                {stage.detail}
              </div>
            </div>
            <span
              className={`rounded border px-1.5 py-0.5 font-mono text-[8px] ${stage.tone}`}
            >
              {stage.badge}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[8.5px] text-white/45">
        <span>T5-small (resource-efficient)</span>
        <span className="text-emerald-300">Pipeline active</span>
      </div>
    </div>
  );
}
