import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { requireUser } from "@/lib/session";
import { ClockIcon, LayersIcon, LinkIcon, MousePointerClickIcon, PlusIcon, RocketIcon } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { ThemeImage } from "@/components/shared/theme-image";
import { StatsCard } from "@/components/shared/stats-card";
import { EmptyPanel } from "@/components/shared/state-panels";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { LinksFilters } from "@/app/(dashboard)/_components/components/links-filters";
import { LinksPagination } from "@/app/(dashboard)/_components/components/links-pagination";
import { LinksTable } from "@/app/(dashboard)/_components/components/links-table";
import { hasActiveFilters, parseFilters } from "@/app/(dashboard)/_components/filters";
import { getSummary, listLinks } from "@/app/(dashboard)/_components/queries";

export const metadata: Metadata = { title: "Your links" };

const numberFormat = new Intl.NumberFormat("en");

async function LinksContent({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  const filters = parseFilters(await searchParams);
  const user = await requireUser();
  const [summary, list] = await Promise.all([getSummary(user.id), listLinks(user.id, filters)]);
  const filtered = hasActiveFilters(filters);

  return (
    <>
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard label="Total links" value={numberFormat.format(summary.totalLinks)} Icon={LinkIcon} />
        <StatsCard
          label="Total clicks"
          value={numberFormat.format(summary.totalClicks)}
          Icon={MousePointerClickIcon}
          hint="Clicks count redirect requests."
        />
        <StatsCard label="Active links" value={numberFormat.format(summary.activeLinks)} Icon={LayersIcon} />
      </section>

      {summary.totalLinks === 0 ? (
        <EmptyPanel
          image="empty-links.svg"
          title="No links yet"
          description="Create your first short link to start sharing and tracking it."
        >
          <Link href="/dashboard/links/new" className={buttonVariants({ size: "lg" })}>
            <PlusIcon className="size-4" />
            Create link
          </Link>
        </EmptyPanel>
      ) : (
        <>
          <LinksFilters filters={filters} />
          {list.items.length === 0 ? (
            <EmptyPanel
              image="empty-links.svg"
              title={filtered ? "No links match your filters" : "No links on this page"}
              description={filtered ? "Try a different search or status, or clear the filters." : "This page is past the end of your list."}
            >
              <Link href="/dashboard" className={buttonVariants({ variant: "outline", size: "lg" })}>
                {filtered ? "Clear filters" : "Back to first page"}
              </Link>
            </EmptyPanel>
          ) : (
            <>
              <div className="lg:overflow-hidden lg:rounded-xl lg:border lg:bg-card/85">
                <LinksTable links={list.items} />
                <LinksPagination filters={filters} total={list.total} pageSize={list.pageSize} />
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <section className="rounded-xl border bg-card/85 p-4 shadow-sm">
                  <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-accent text-link"><ClockIcon aria-hidden="true" /></span><div><h2 className="text-lg font-extrabold">Link activity</h2><p className="text-sm text-secondary-foreground">Total clicks for links on this page.</p></div></div>
                  <ul className="mt-3 divide-y border-t text-sm">
                    {list.items.slice(0, 3).map((link) => <li key={link.id} className="flex items-center justify-between gap-3 py-2"><Link href={`/dashboard/links/${link.id}/analytics`} className="min-w-0 truncate font-semibold text-link hover:underline" aria-label={`View click activity for ${link.slug}`}>/r/{link.slug}</Link><span className="shrink-0 tabular-nums text-secondary-foreground">{numberFormat.format(link.clicks)} {link.clicks === 1 ? "click" : "clicks"}</span></li>)}
                  </ul>
                </section>
                <section className="relative isolate flex min-h-48 items-start overflow-hidden rounded-xl border bg-card/85 p-5 shadow-sm">
                  <div className="relative z-10 max-w-[68%]"><h2 className="flex items-center gap-3 text-xl font-extrabold"><RocketIcon aria-hidden="true" className="size-7 text-link" />Need a new link?</h2><p className="mt-3 text-sm text-secondary-foreground">Create a short link, choose a custom slug and track how often it gets opened.</p><Link href="/dashboard/links/new" className={buttonVariants({ size: "lg", className: "mt-4" })}><PlusIcon aria-hidden="true" />Create link</Link></div>
                  <ThemeImage name="empty-links.svg" width={480} height={340} className="pointer-events-none absolute right-0 bottom-0 w-[37%]" />
                </section>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
}

function LinksSkeleton() {
  return (
    <div role="status" aria-label="Loading links" className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-24 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-11 rounded-lg" />
      <div className="flex flex-col gap-px overflow-hidden rounded-xl border">
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-16 rounded-none" />
        ))}
      </div>
    </div>
  );
}

export default function LinksPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <div className="mx-auto flex w-full max-w-375 flex-col gap-5">
      <PageHeader
        title="Your links"
        description="Manage and track all your short links."
      />
      <Suspense fallback={<LinksSkeleton />}>
        <LinksContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
