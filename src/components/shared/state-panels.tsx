"use client";

import { RotateCcwIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ThemeImage } from "@/components/shared/theme-image";

type PanelProps = { image: string; title: string; description: string; children?: ReactNode };

export function EmptyPanel({ image, title, description, children }: PanelProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border bg-card px-6 py-12 text-center shadow-card">
      <ThemeImage name={image} width={480} height={340} className="h-auto w-56" />
      <div className="max-w-md">
        <h2 className="font-sans text-xl/7 font-semibold">{title}</h2>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
      {children ? <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div> : null}
    </div>
  );
}

export function ErrorPanel({ retry, message }: { retry: () => void; message?: string }) {
  return (
    <EmptyPanel
      image="server-error.svg"
      title="Something went wrong"
      description={message ?? "We couldn't load this page. Check your connection and try again."}
    >
      <Button onClick={retry} size="lg">
        <RotateCcwIcon className="size-4" />
        Try again
      </Button>
    </EmptyPanel>
  );
}
