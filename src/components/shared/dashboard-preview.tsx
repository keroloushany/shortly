import { cn } from "@/lib/utils";
import { BarChart3Icon, LayersIcon, LinkIcon, MousePointerClickIcon, PlusIcon } from "lucide-react";
import { BrandMark } from "@/components/shared/brand-logo";

const SAMPLE_POINTS = [5, 14, 16, 25, 21, 20, 27, 26, 34, 31, 29, 42, 41, 38, 49, 46, 53, 52, 59];
const KPIS = [
  { label: "Total links", value: "124", Icon: LinkIcon },
  { label: "Total clicks", value: "12,480", Icon: MousePointerClickIcon },
  { label: "Active links", value: "118", Icon: LayersIcon },
];

function ClicksChart() {
  const max = 60;
  const points = SAMPLE_POINTS.map((value, i) => [(i / (SAMPLE_POINTS.length - 1)) * 300, 80 - (value / max) * 72] as const);
  const line = points.reduce((path, [x, y], index) => {
    if (index === 0) return `M${x} ${y}`;
    const [previousX, previousY] = points[index - 1];
    const midpoint = (previousX + x) / 2;
    return `${path} C${midpoint} ${previousY} ${midpoint} ${y} ${x} ${y}`;
  }, "");
  return (
    <svg data-preview-chart viewBox="0 0 300 84" className="h-24 w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="preview-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--chart-1)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--chart-1)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[8, 26, 44, 62, 80].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="var(--border)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${line} L300 84 L0 84 Z`} fill="url(#preview-fill)" />
      <path d={line} fill="none" stroke="var(--chart-1)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

export function DashboardPreview({ className }: { className?: string }) {
  return (
    <figure className={cn("relative isolate min-w-0", className)}>
      <div aria-hidden="true" className="absolute -inset-x-4 -inset-y-5 -z-10 rotate-[-10deg] rounded-[36%_60%_35%_65%/50%_40%_60%_50%] bg-linear-to-br from-chart-2/20 via-chart-1/10 to-chart-2/20 sm:-inset-x-9 sm:-inset-y-8" />
      <div
        aria-hidden="true"
        className="pointer-events-none overflow-hidden rounded-[20px] border bg-card p-1.5 shadow-dialog select-none"
      >
        <div className="flex">
          <div className="hidden w-25 shrink-0 flex-col gap-3 rounded-l-xl border-r bg-muted/45 p-2.5 sm:flex xl:w-35">
            <div className="flex items-center gap-1.5 font-heading text-sm font-extrabold">
              <BrandMark className="size-4" />
              Shortly
            </div>
            <div className="flex items-center gap-2 rounded-md bg-sidebar-accent px-2 py-1.5 text-xs font-medium text-sidebar-accent-foreground">
              <LinkIcon className="size-3.5" />
              Links
            </div>
            <span className="flex items-center gap-2 px-2 py-1 text-[11px]">
              <PlusIcon className="size-3.5" />Create link
            </span>
            <span className="flex items-center gap-2 px-2 py-1 text-[11px]">
              <BarChart3Icon className="size-3.5" />Click analytics
            </span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-r-xl bg-muted/30 p-3 sm:p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-heading text-lg font-extrabold">Dashboard</p>
                <p className="text-xs text-muted-foreground">Manage and track all your short links.</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground">
                <PlusIcon className="size-3" /> Create link
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {KPIS.map(({ label, value, Icon }) => (
                <div key={label} className="rounded-lg border bg-card p-2.5">
                  <span className="flex size-6 items-center justify-center rounded-md bg-accent text-link">
                    <Icon className="size-3.5" />
                  </span>
                  <p className="mt-1.5 font-heading text-lg font-bold tabular-nums">{value}</p>
                  <p className="text-[11px] text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border bg-card px-4 py-3">
              <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold">
                <p>Clicks over time</p>
                <span className="rounded-md border px-2 py-1 text-[9px]">Last 30 days</span>
              </div>
              <ClicksChart />
              <div className="flex justify-between text-[9px] text-secondary-foreground">
                <span>Jan 1</span>
                <span>Jan 7</span>
                <span>Jan 13</span>
                <span>Jan 19</span>
                <span>Jan 25</span>
                <span>Jan 30</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
