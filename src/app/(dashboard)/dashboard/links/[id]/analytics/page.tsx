import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import {
  ArrowLeftIcon,
  CalendarCheck2Icon,
  CalendarDaysIcon,
  ClockIcon,
  ExternalLinkIcon,
  LayersIcon,
  LinkIcon,
  MousePointerClickIcon,
  PencilIcon,
  TrendingUpIcon
} from "lucide-react";
import { CopyButton } from "@/components/shared/copy-button";
import { LocalDate } from "@/components/shared/local-date";
import { PageHeader } from "@/components/shared/page-header";
import { StatsCard } from "@/components/shared/stats-card";
import { EmptyPanel } from "@/components/shared/state-panels";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AnalyticsRange } from "@/app/(dashboard)/_components/components/analytics-range";
import { ClicksChart } from "@/app/(dashboard)/_components/components/clicks-chart";
import { LinkStatusBadge } from "@/app/(dashboard)/_components/components/link-status-badge";
import { getLink, getLinkStats } from "@/app/(dashboard)/_components/queries";
import { RANGES, type Range } from "@/app/(dashboard)/_components/types";

export const metadata: Metadata = { title: "Analytics" };

const numberFormat = new Intl.NumberFormat("en");
const shortDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

function parseRange(value: string | string[] | undefined): Range {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return (RANGES as readonly number[]).includes(n) ? (n as Range) : 30;
}

type AnalyticsProps = {
  params: PageProps<"/dashboard/links/[id]/analytics">["params"];
  searchParams: PageProps<"/dashboard/links/[id]/analytics">["searchParams"];
};

async function AnalyticsContent({ params, searchParams }: AnalyticsProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const range = parseRange(query.range);
  const user = await requireUser(`/dashboard/links/${id}/analytics`);
  const link = await getLink(user.id, id);
  if (!link) notFound();
  const stats = await getLinkStats(link.id, link.clicks, range);
  const summary = `Daily clicks for the last ${range} days: ${numberFormat.format(stats.periodClicks)} in total.`;

  return (
    <>
      <section aria-label="Link summary" className="flex flex-col gap-4 rounded-xl border bg-card/90 p-4 shadow-sm xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-accent text-link"><LinkIcon className="size-7" aria-hidden="true" /></span>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={link.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-bold break-all text-link hover:underline"
              >
                {link.shortUrl.replace(/^https?:\/\//, "")} <ExternalLinkIcon aria-hidden="true" className="inline size-4 align-[-2px]" />
              </a>
              <LinkStatusBadge status={link.status} />
            </div>
            <p className="truncate text-sm text-muted-foreground" title={link.destinationUrl}>
              Destination: {link.destinationUrl}
            </p>
          </div>
        </div>
        <dl className="flex flex-wrap gap-x-7 gap-y-3 text-sm xl:border-l xl:px-5">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-2"><CalendarDaysIcon aria-hidden="true" className="row-span-2 size-5 text-secondary-foreground" /><dt className="text-xs text-secondary-foreground">Created</dt><dd><LocalDate iso={link.createdAt} /></dd></div>
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-2"><CalendarDaysIcon aria-hidden="true" className="row-span-2 size-5 text-secondary-foreground" /><dt className="text-xs text-secondary-foreground">Expiration</dt><dd>{link.expiresAt ? <LocalDate iso={link.expiresAt} withTime /> : "No expiration"}</dd></div>
        </dl>
        <div className="flex shrink-0 flex-wrap gap-2">
          <CopyButton value={link.shortUrl} label="Copy" />
          <a href={link.shortUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>
            <ExternalLinkIcon className="size-4" />
            Open
          </a>
          <Link href={`/dashboard/links/${link.id}/edit`} className={buttonVariants({ variant: "outline" })}>
            <PencilIcon className="size-4" />
            Edit
          </Link>
        </div>
      </section>

      <section aria-label="Key numbers" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard label="Total clicks (all time)" value={numberFormat.format(stats.totalClicks)} Icon={MousePointerClickIcon} />
        <StatsCard label={`Clicks, last ${range} days`} value={numberFormat.format(stats.periodClicks)} Icon={TrendingUpIcon} />
        <StatsCard label={`Active days, last ${range}`} value={numberFormat.format(stats.activeDays)} Icon={CalendarCheck2Icon} />
        <StatsCard
          label="Last click"
          value={stats.lastClickAt ? <span className="block text-base leading-5"><LocalDate iso={stats.lastClickAt} withTime /></span> : "—"}
          Icon={ClockIcon}
        />
      </section>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="chart-heading" className="min-w-0 rounded-xl border bg-card/90 p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="chart-heading" className="font-sans text-xl/7 font-semibold">
                Clicks over time
              </h2>
              <p className="text-sm text-muted-foreground">Clicks count redirect requests. Days are UTC calendar days.</p>
            </div>
            <AnalyticsRange range={range} />
          </div>
          <div className="mt-3">
            {stats.periodClicks === 0 ? (
              <EmptyPanel
                image="empty-analytics.svg"
                title="No clicks in this period"
                description="Share the short link and its daily clicks will show up here."
              />
            ) : (
              <ClicksChart data={stats.daily} summary={summary} />
            )}
          </div>
        </section>

        <section aria-labelledby="period-heading" className="rounded-xl border bg-card/90 p-4 shadow-sm">
          <h2 id="period-heading" className="text-lg font-extrabold">Period breakdown</h2>
          <div className="mt-4 flex flex-wrap items-center gap-5 sm:flex-nowrap">
            <div aria-hidden="true" className="grid size-36 shrink-0 place-items-center rounded-full lg:size-40" style={{ background: `conic-gradient(var(--chart-1) ${stats.activeDays / range * 100}%, var(--accent) 0)` }}>
              <div className="grid size-[72%] content-center rounded-full bg-card text-center"><span className="font-heading text-2xl font-extrabold tabular-nums">{numberFormat.format(stats.periodClicks)}</span><span className="text-xs">Clicks</span></div>
            </div>
            <dl className="min-w-36 flex-1 divide-y text-sm">
              <div className="flex items-center justify-between gap-2 py-2"><dt className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-chart-1" aria-hidden="true" />Days with clicks</dt><dd className="font-semibold">{stats.activeDays}</dd></div>
              <div className="flex items-center justify-between gap-2 py-2"><dt className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-accent" aria-hidden="true" />Days without clicks</dt><dd className="font-semibold">{range - stats.activeDays}</dd></div>
              <div className="flex items-center justify-between gap-2 py-2"><dt className="flex items-center gap-2"><LayersIcon className="size-3.5 text-link" aria-hidden="true" />Clicks in period</dt><dd className="font-semibold">{numberFormat.format(stats.periodClicks)}</dd></div>
            </dl>
          </div>
        </section>
      </div>

      <section aria-labelledby="daily-heading" className="overflow-hidden rounded-xl border bg-card/90 shadow-sm">
        <h2 id="daily-heading" className="flex items-center gap-2 px-4 py-3 font-sans text-xl/7 font-bold">
          <CalendarDaysIcon className="size-5 text-muted-foreground" aria-hidden="true" />
          Daily counts
        </h2>
        <div className="max-h-52 overflow-auto border-t" tabIndex={0} role="region" aria-label="Daily click counts">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-accent text-left">
              <tr>
                <th scope="col" className="px-4 py-2 font-medium">Date</th>
                <th scope="col" className="px-4 py-2 text-right font-medium">Clicks</th>
              </tr>
            </thead>
            <tbody className="overflow-auto">
              {[...stats.daily].reverse().map((day) => (
                <tr key={day.date} className="border-t">
                  <td className="px-4 py-2">{shortDate.format(new Date(`${day.date}T00:00:00Z`))}</td>
                  <td className="px-4 py-2 text-right tabular-nums">{numberFormat.format(day.clicks)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default function AnalyticsPage({ params, searchParams }: PageProps<"/dashboard/links/[id]/analytics">) {
  return (
    <div className="mx-auto flex w-full max-w-375 flex-col gap-5">
      <PageHeader
        title="Analytics"
        description="Daily click counts for this short link."
        leading={
          <Link href="/dashboard" aria-label="Back to links" className={buttonVariants({ variant: "outline", size: "icon-lg", className: "border-border bg-card/70" })}>
            <ArrowLeftIcon className="size-4" />
          </Link>
        }
      />
      <Suspense
        fallback={
          <div role="status" aria-label="Loading analytics" className="flex flex-col gap-6">
            <Skeleton className="h-32 rounded-xl" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-96 rounded-xl" />
          </div>
        }
      >
        <AnalyticsContent params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
