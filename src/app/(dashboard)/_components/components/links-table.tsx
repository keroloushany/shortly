"use client";
import { LinkIcon } from "lucide-react";
import type { ComponentProps } from "react";
import Link from "next/link";
import { LocalDate } from "@/components/shared/local-date";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { LinkDto } from "../types";
import { LinkRowActions, ShortLinkQuickActions } from "./link-row-actions";
import { LinkStatusBadge } from "./link-status-badge";

function LinkRow(props: Pick<ComponentProps<"tr">, "ref" | "role" | "className" | "children">) {
  return <TableRow {...props} />;
}

const numberFormat = new Intl.NumberFormat("en");

function ExpirationCell({ link }: { link: LinkDto }) {
  if (!link.expiresAt) return <span className="text-muted-foreground">—</span>;
  return (
    <span className={link.status === "expired" ? "text-muted-foreground" : undefined}>
      <LocalDate iso={link.expiresAt} withTime />
    </span>
  );
}

export function LinksTable({ links }: { links: LinkDto[] }) {
  return (
    <Table
      role="table"
      aria-label="Your links"
      className="max-lg:block lg:min-w-0"
      containerProps={{ className: "lg:overflow-x-auto" }}
    >
      <TableHeader role="rowgroup" className="bg-accent/40 max-lg:sr-only">
        <TableRow role="row" className="hover:bg-transparent">
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold">Short link</TableHead>
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold">Destination URL</TableHead>
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold text-right">Clicks</TableHead>
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold">Status</TableHead>
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold">Expiration</TableHead>
          <TableHead role="columnheader" scope="col" className="h-11 px-4 font-semibold text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody role="rowgroup" className="max-lg:flex max-lg:flex-col max-lg:gap-3 max-lg:[&_tr:last-child]:border">
        {links.map((link) => {
          const destination = link.destinationUrl.split(/[?#]/, 1)[0];
          return (
            <LinkRow key={link.id} role="row" className="max-lg:grid max-lg:grid-cols-[minmax(0,1fr)_auto] max-lg:gap-x-4 max-lg:gap-y-2 max-lg:rounded-xl max-lg:border max-lg:bg-card max-lg:p-4 lg:h-12.75">
              <TableCell role="cell" className="min-w-0 max-lg:col-span-2 max-lg:p-0 lg:px-4">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/dashboard/links/${link.id}/analytics`}
                    className="inline-block max-w-full text-sm font-semibold whitespace-normal break-all text-link hover:underline"
                    title={link.shortUrl}
                  >
                    /r/{link.slug}
                  </Link>
                  <ShortLinkQuickActions link={link} />
                </div>
              </TableCell>
              <TableCell role="cell" className="min-w-0 max-lg:col-span-2 max-lg:p-0 lg:max-w-60 lg:px-4 2xl:max-w-72">
                <div className="flex items-center gap-2.5">
                  <span className="hidden size-8 shrink-0 place-items-center rounded-lg bg-accent text-link lg:grid"><LinkIcon aria-hidden="true" className="size-4" /></span>
                  <span className="min-w-0 truncate text-secondary-foreground" title={destination}>{destination}</span>
                </div>
              </TableCell>
              <TableCell role="cell" className="tabular-nums max-lg:p-0 max-lg:text-muted-foreground lg:px-4 lg:text-right">
                {numberFormat.format(link.clicks)}<span className="lg:hidden"> {link.clicks === 1 ? "click" : "clicks"}</span>
              </TableCell>
              <TableCell role="cell" className="max-lg:p-0 max-lg:text-right lg:px-4">
                <LinkStatusBadge status={link.status} />
              </TableCell>
              <TableCell role="cell" className="text-sm max-lg:col-span-2 max-lg:p-0 lg:px-4">
                <span className="text-muted-foreground lg:hidden">Expires </span>
                <ExpirationCell link={link} />
              </TableCell>
              <TableCell role="cell" className="max-lg:col-span-2 max-lg:border-t max-lg:p-0 max-lg:pt-2 lg:px-4">
                <LinkRowActions link={link} />
              </TableCell>
            </LinkRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
