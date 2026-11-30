"use client";
import { Button } from "@/components/ui/button";
import { PublicStatePage } from "@/components/shared/public-state-page";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <PublicStatePage
      image="server-error.svg"
      title="Something went wrong"
      description="We hit an unexpected problem. Try again, and if it keeps happening come back in a little while."
    >
      <Button size="lg" onClick={retry}>
        Try again
      </Button>
    </PublicStatePage>
  );
}
