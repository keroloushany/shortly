import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { buildShortUrl } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { LinkForm } from "@/app/(dashboard)/_components/components/link-form";

export const metadata: Metadata = { title: "Create link" };

export default function NewLinkPage() {
  return (
    <div className="mx-auto flex w-full max-w-375 flex-col gap-8">
      <PageHeader title="Create link" description="Create a short link with an optional custom slug and expiration." leading={<Link href="/dashboard" aria-label="Back to links" className={buttonVariants({ variant: "outline", size: "icon-lg", className: "border-border bg-card/70" })}><ArrowLeftIcon aria-hidden="true" /></Link>} />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <LinkForm shortPrefix={buildShortUrl("")} />
      </Suspense>
    </div>
  );
}
