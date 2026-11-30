"use client";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const config = { clicks: { label: "Clicks", color: "var(--link)" } } satisfies ChartConfig;
const axisTick = { fill: "var(--muted-foreground)" };

const dayLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });
const fullLabel = new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" });
const parse = (date: string) => new Date(`${date}T00:00:00Z`);

type ClicksChartProps = { data: { date: string; clicks: number }[]; summary: string };

export function ClicksChart({ data, summary }: ClicksChartProps) {
  return (
    <ChartContainer config={config} className="motion-feedback aspect-auto h-52 w-full" role="img" aria-label={summary}>
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }} accessibilityLayer>
        <defs>
          <linearGradient id="clicks-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-clicks)" stopOpacity={0.36} />
            <stop offset="100%" stopColor="var(--color-clicks)" stopOpacity={0.06} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={52}
          tick={axisTick}
          tickFormatter={(value: string) => dayLabel.format(parse(value))}
        />
        <YAxis tick={axisTick} tickLine={false} axisLine={false} width={36} allowDecimals={false} />
        <ChartTooltip
          cursor={false}
          isAnimationActive={false}
          content={
            <ChartTooltipContent
              className="motion-feedback"
              indicator="line"
              labelFormatter={(value) => fullLabel.format(parse(String(value)))}
            />
          }
        />
        <Area
          dataKey="clicks"
          type="monotone"
          stroke="var(--color-clicks)"
          strokeWidth={2.5}
          fill="url(#clicks-fill)"
          isAnimationActive={false}
          dot={data.length <= 14}
        />
      </AreaChart>
    </ChartContainer>
  );
}
