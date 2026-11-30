import type { ReactNode } from "react";
import { SimpleHeader } from "@/components/layout/public-header";
import { ThemeImage } from "@/components/shared/theme-image";
import { DashboardPreview } from "@/components/shared/dashboard-preview";

type AuthShellProps = { title: ReactNode; description: string; children: ReactNode };

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_28rem_at_15%_85%,var(--accent),transparent_70%)]"
      />
      <ThemeImage name="background-waves.svg" width={1200} height={320} className="pointer-events-none absolute right-0 bottom-0 -z-10 w-full opacity-70 dark:opacity-45" />
      <SimpleHeader />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto grid w-full max-w-357 flex-1 items-center gap-12 px-4 py-8 sm:px-8 lg:grid-cols-[51fr_49fr] lg:gap-16 lg:py-6"
      >
        <div className="hidden flex-col gap-6 lg:flex">
          <p className="max-w-xl font-heading text-5xl/14 font-extrabold tracking-[-0.035em] xl:text-[56px]/16">{title}</p>
          <p className="max-w-lg text-xl/8 text-muted-foreground">{description}</p>
          <DashboardPreview className="mt-9 max-w-153 **:data-preview-chart:h-17" />
        </div>
        <div className="mx-auto w-full max-w-120 xl:max-w-160">{children}</div>
      </main>
    </div>
  );
}
