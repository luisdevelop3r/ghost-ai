import { CircleGauge, FileText, Share2, type LucideIcon } from "lucide-react";

interface AuthFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: AuthFeature[] = [
  {
    icon: CircleGauge,
    title: "AI Architecture Generation",
    description:
      "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Share2,
    title: "Real-time Collaboration",
    description:
      "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description:
      "Export a complete Markdown technical spec directly from the canvas graph.",
  },
];

/** Left panel of the auth layout. Hidden below the lg breakpoint. */
export function AuthBrandPanel() {
  return (
    <aside className="hidden flex-col border-r border-surface-border bg-surface px-14 pt-12 pb-10 lg:flex">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="size-6 rounded-sm bg-brand" />
        <span className="text-sm font-semibold text-copy-primary">
          Ghost AI
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <p className="max-w-[17rem] text-2xl leading-snug font-semibold tracking-tight text-copy-primary">
          Design systems at the speed of thought.
        </p>
        <p className="mt-4 max-w-[28rem] text-[0.8125rem] leading-relaxed text-copy-muted">
          Describe your architecture in plain English. Ghost AI maps it to a
          shared canvas your whole team can refine in real time.
        </p>

        <ul className="mt-10 flex flex-col gap-6">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm border border-brand/30 bg-accent-dim text-brand">
                <Icon className="size-3" />
              </span>
              <div>
                <p className="text-sm font-medium text-copy-secondary">
                  {title}
                </p>
                <p className="mt-1 text-xs text-copy-muted">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-copy-faint">
        © 2026 Ghost AI. All rights reserved.
      </p>
    </aside>
  );
}
