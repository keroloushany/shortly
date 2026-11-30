import type { Metadata } from "next";
import Link from "next/link";
import { HomeIcon, LinkIcon } from "lucide-react";
import { PublicStatePage } from "@/components/shared/public-state-page";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Link expired", robots: { index: false } };

export default function LinkExpiredPage() {
  return (
    <PublicStatePage
      image="link-expired.svg"
      title={
        <>
          This link has <span className="shortly-underline">expired.</span>
        </>
      }
      description="The short link you opened is no longer active because its expiration date has passed."
    >
      <Link href="/" className={buttonVariants({ size: "xl", className: "sm:min-w-70" })}>
        <HomeIcon aria-hidden="true" /> Back to home
      </Link>
      <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-3 text-secondary-foreground">
        <span>Want to create your own short link?</span>
        <Link href="/#main" className={buttonVariants({ variant: "outline", size: "lg", className: "border-border bg-accent text-link" })}>
          <LinkIcon aria-hidden="true" /> Create a short link
        </Link>
      </div>
    </PublicStatePage>
  );
}
