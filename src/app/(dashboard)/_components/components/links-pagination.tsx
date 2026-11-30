import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { filtersToHref } from "../filters";
import type { LinkFilters } from "../types";
import { buttonVariants } from "@/components/ui/button";

type LinksPaginationProps = { filters: LinkFilters; total: number; pageSize: number };

function pageWindow(current: number, last: number) {
  const pages = new Set([1, last, current - 1, current, current + 1]);
  return [...pages].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b);
}

export function LinksPagination({ filters, total, pageSize }: LinksPaginationProps) {
  const last = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (filters.page - 1) * pageSize + 1;
  const to = Math.min(total, filters.page * pageSize);
  const href = (page: number) => filtersToHref(filters, { page });
  const pages = pageWindow(filters.page, last);

  return (
    <div className="flex min-h-14 flex-col items-center justify-between gap-3 px-4 py-2 sm:flex-row lg:border-t">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {from}–{to} of {total} {total === 1 ? "link" : "links"}
      </p>
      {total > 0 ? (
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1.5">
          {filters.page > 1 ? (
            <Link href={href(filters.page - 1)} aria-label="Previous page" className={buttonVariants({ variant: "outline", size: "icon" })}>
              <ChevronLeftIcon className="size-4" />
            </Link>
          ) : null}
          {pages.map((page, index) => (
            <span key={page} className="flex items-center gap-1">
              {index > 0 && page - pages[index - 1] > 1 ? <span aria-hidden="true" className="px-1 text-muted-foreground">…</span> : null}
              <Link
                href={href(page)}
                aria-label={`Page ${page}`}
                aria-current={page === filters.page ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: page === filters.page ? "default" : "outline", size: "icon" }),
                  "tabular-nums",
                )}
              >
                {page}
              </Link>
            </span>
          ))}
          {filters.page < last ? (
            <Link href={href(filters.page + 1)} aria-label="Next page" className={buttonVariants({ variant: "outline", size: "icon" })}>
              <ChevronRightIcon className="size-4" />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
