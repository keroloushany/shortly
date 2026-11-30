import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { PublicHeader } from "@/components/layout/public-header";
import { ThemeImage } from "@/components/shared/theme-image";

type PublicStatePageProps = {
  image: string;
  title: ReactNode;
  description: string;
  eyebrow?: ReactNode;
  split?: boolean;
  children?: ReactNode;
  details?: ReactNode;
  footer?: ReactNode;
};

export function PublicStatePage({ image, title, description, eyebrow, split, children, details, footer }: PublicStatePageProps) {
  return (
    <div className="shortly-surface relative isolate flex min-h-dvh flex-col overflow-x-clip">
      <ThemeImage name="background-waves.svg" width={1200} height={320} className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-auto w-full max-h-52 object-cover object-bottom dark:opacity-60" />
      <PublicHeader />
      <main
        id="main"
        tabIndex={-1}
        className={cn(
          "mx-auto flex w-full max-w-364 flex-col items-center gap-8 px-4 py-12 sm:px-8",
          split ? "lg:grid lg:grid-cols-[1.08fr_1fr] lg:gap-7 lg:px-11 lg:pt-14 lg:pb-9" : "flex-1 justify-center text-center lg:pb-36",
        )}
      >
        <div className={cn("flex flex-col gap-6", split ? "w-full items-start text-left" : "max-w-4xl items-center lg:gap-5")}>
          {split ? null : (
            <ThemeImage name={image} width={480} height={340} className="h-auto w-72 sm:w-112.5" />
          )}
          {eyebrow}
          <h1 className="text-4xl/11 font-extrabold tracking-[-0.035em] sm:text-5xl/14 lg:text-[64px]/[1.08]">{title}</h1>
          <p className="max-w-185 text-lg/7 text-secondary-foreground sm:text-xl/8 text-pretty">{description}</p>
          {details}
          {children ? <div className={cn("flex flex-wrap gap-3", split ? "" : "w-full justify-center")}>{children}</div> : null}
        </div>
        {split ? (
          <ThemeImage name={image} width={480} height={340} className="h-auto w-full max-w-md lg:max-w-none" />
        ) : null}
      </main>
      {footer}
    </div>
  );
}
