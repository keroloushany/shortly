import type { ReactNode } from "react";
import { BrandLogo } from "@/components/shared/brand-logo";

type AuthFormCardProps = { title: string; description: string; children: ReactNode };

export function AuthFormCard({ title, description, children }: AuthFormCardProps) {
  return (
    <div className="motion-enter rounded-3xl border bg-card p-6 shadow-dialog sm:p-10 xl:min-h-187.5 xl:px-14 xl:py-8">
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <BrandLogo className="mb-3 text-[28px] [&_svg]:size-10" />
        <h1 className="text-3xl/9 font-extrabold xl:text-4xl/11">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}
