import { cn } from "@/lib/utils";
import type { LinkStatus } from "../types";
import { Badge } from "@/components/ui/badge";

const STATUS = {
  active: { label: "Active", className: "bg-success-background text-success-foreground" },
  disabled: { label: "Disabled", className: "bg-secondary text-secondary-foreground" },
  expired: { label: "Expired", className: "bg-error-background text-error-foreground" },
} as const;

export function LinkStatusBadge({ status, className }: { status: LinkStatus; className?: string }) {
  const { label, className: tone } = STATUS[status];
  return (
    <Badge key={status} variant="secondary" className={cn("motion-feedback h-6 gap-1.5 rounded-lg px-2.5", tone, className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {label}
    </Badge>
  );
}
