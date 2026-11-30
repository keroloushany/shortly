import Link from "next/link";
import { BrandLogo } from "@/components/shared/brand-logo";

export function PublicFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <BrandLogo className="text-xl" />
        <nav aria-label="Footer" className="flex items-center gap-6">
          <Link href="/#features" className="hover:text-foreground">
            Features
          </Link>
          <Link href="/sign-in" className="hover:text-foreground">
            Sign in
          </Link>
        </nav>
        <p>© {new Date().getFullYear()} Kerolous Hany. MIT licensed.</p>
      </div>
    </footer>
  );
}
