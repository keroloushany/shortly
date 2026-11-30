import type { ReactNode } from "react";
import { CheckCircle2Icon, ExternalLinkIcon } from "lucide-react";
import { CopyButton } from "@/components/shared/copy-button";
import { QRCodeDialog } from "./qr-code-dialog";

type ShortLinkResultProps = {
  shortUrl: string;
  slug: string;
  heading?: string;
  children?: ReactNode;
};

export function ShortLinkResult({ shortUrl, slug, heading = "Your short link is ready", children }: ShortLinkResultProps) {
  return (
    <div role="status" className="motion-feedback rounded-xl border border-success/30 bg-success-background/60 p-4 text-left">
      <p className="flex items-center gap-2 text-sm font-semibold text-success-foreground">
        <CheckCircle2Icon className="size-4" aria-hidden="true" />
        {heading}
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <a
          href={shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 items-center gap-2 text-base font-semibold break-all text-link hover:underline sm:text-lg"
        >
          {shortUrl.replace(/^https?:\/\//, "")}<ExternalLinkIcon className="size-4 shrink-0" aria-hidden="true" />
        </a>
        <div className="flex shrink-0 items-center gap-2">
          <CopyButton value={shortUrl} label="Copy" />
          <QRCodeDialog url={shortUrl} slug={slug} withLabel />
        </div>
      </div>
      {children}
    </div>
  );
}
