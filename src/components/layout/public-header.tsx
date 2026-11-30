"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { buttonVariants } from "@/components/ui/button";


export function SimpleHeader({ className }: { className?: string }) {
  return (
    <header className={cn("mx-auto flex h-18 w-full max-w-364 items-center justify-between px-4 sm:px-8 lg:px-11", className)}>
      <BrandLogo className="sm:text-[28px] [&_svg]:sm:size-9" />
      <ThemeToggle />
    </header>
  );
}


export function PublicHeader() {
  const { data: session } = authClient.useSession();

  return (
    <header className="relative mx-auto flex h-19 w-full max-w-364 items-center justify-between gap-1 px-3 sm:gap-2 sm:px-8 lg:px-11">
      <BrandLogo className="shrink-0 text-[21px] sm:text-[28px] [&_svg]:size-6 [&_svg]:sm:size-9" />
      <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 sm:flex">
        <Link
          href="/#features"
          className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "text-base")}
        >
          Features
        </Link>
      </nav>
      <div className="flex items-center gap-1 sm:gap-2">
        {session ? (
          <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "max-sm:px-2.5 sm:min-w-36" })}>
            Dashboard
          </Link>
        ) : (
          <>
            <Link href="/sign-in" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "font-semibold max-sm:px-2")}>
              Sign in
            </Link>
            <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "max-sm:px-2.5 sm:min-w-36" })}>
              Get started
            </Link>
          </>
        )}
        <ThemeToggle />
      </div>
    </header>
  );
}
