"use client";
import { ErrorPanel } from "@/components/shared/state-panels";

export default function DashboardError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <ErrorPanel retry={retry} />
    </div>
  );
}
