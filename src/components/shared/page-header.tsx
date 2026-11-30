import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: ReactNode;
  leading?: ReactNode;
};

export function PageHeader({ title, description, actions, leading }: PageHeaderProps) {
  return (
    <div className="motion-enter flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:pr-64">
      <div className="flex min-w-0 items-start gap-4">
        {leading}
        <div className="min-w-0">
          <h1 className="text-3xl/9 font-extrabold sm:text-[32px]/9">{title}</h1>
          {description ? <p className="mt-1 text-secondary-foreground">{description}</p> : null}
        </div>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
