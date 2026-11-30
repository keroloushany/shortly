import Link from "next/link";
import { EmptyPanel } from "@/components/shared/state-panels";
import { buttonVariants } from "@/components/ui/button";

export default function DashboardNotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <EmptyPanel
        image="404-not-found.svg"
        title="Link not found"
        description="This link doesn’t exist or isn’t in your account."
      >
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          Back to links
        </Link>
      </EmptyPanel>
    </div>
  );
}
