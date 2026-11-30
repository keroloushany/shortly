"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { RANGES, type Range } from "../types";

export function AnalyticsRange({ range }: { range: Range }) {
  return (
    <nav aria-label="Date range" className="inline-flex rounded-lg bg-muted p-1">
      {RANGES.map((days) => (
        <Link
          key={days}
          href={`?range=${days}`}
          replace
          scroll={false}
          aria-current={days === range ? "true" : undefined}
          className={cn(
            "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground",
            days === range && "bg-card text-foreground shadow-sm",
          )}
        >
          {days} days
        </Link>
      ))}
    </nav>
  );
}
