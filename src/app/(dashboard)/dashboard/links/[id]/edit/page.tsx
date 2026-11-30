import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { buildShortUrl } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { LinkForm } from "@/app/(dashboard)/_components/components/link-form";
import { getLink } from "@/app/(dashboard)/_components/queries";

export const metadata: Metadata = { title: "Edit link" };

async function EditContent({ params }: { params: PageProps<"/dashboard/links/[id]/edit">["params"] }) {
  const { id } = await params;
  const user = await requireUser(`/dashboard/links/${id}/edit`);
  const link = await getLink(user.id, id);
  if (!link) notFound();
  return <LinkForm key={link.id} shortPrefix={buildShortUrl("")} link={link} />;
}

export default function EditLinkPage({ params }: PageProps<"/dashboard/links/[id]/edit">) {
  return (
    <div className="mx-auto flex w-full max-w-375 flex-col gap-8">
      <PageHeader title="Edit link" description="Change the destination, expiration or whether the link is on." leading={<Link href="/dashboard" aria-label="Back to links" className={buttonVariants({ variant: "outline", size: "icon-lg", className: "border-border bg-card/70" })}><ArrowLeftIcon aria-hidden="true" /></Link>} />
      <Suspense fallback={<Skeleton className="h-96 rounded-xl" />}>
        <EditContent params={params} />
      </Suspense>
    </div>
  );
}
