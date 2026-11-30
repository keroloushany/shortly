import type { Metadata } from "next";
import Link from "next/link";
import { PublicStatePage } from "@/components/shared/public-state-page";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Link unavailable", robots: { index: false } };

export default function LinkDisabledPage() {
  return (
    <PublicStatePage
      image="link-disabled.svg"
      title={
        <>
          This link is <span className="text-link">unavailable</span>.
        </>
      }
      description="The owner has turned this short link off, so it isn't redirecting right now."
    >
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Back to home
      </Link>
    </PublicStatePage>
  );
}
