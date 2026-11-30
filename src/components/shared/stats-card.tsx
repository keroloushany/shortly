import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type StatsCardProps = { label: string; value: ReactNode; Icon: LucideIcon; hint?: string };

export function StatsCard({ label, value, Icon, hint }: StatsCardProps) {
  return (
    <div className="flex items-center gap-4 min-h-19.5 rounded-[12px] border bg-card/85 p-3.5 shadow-sm">
      <span className="flex size-13 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-heading text-[26px]/7 font-extrabold tabular-nums">
          {typeof value === "string" ? <span key={value} className="motion-feedback">{value}</span> : value}
        </p>
        <p className="text-sm text-secondary-foreground">{label}</p>
        {hint ? <p className="sr-only">{hint}</p> : null}
      </div>
    </div>
  );
}
