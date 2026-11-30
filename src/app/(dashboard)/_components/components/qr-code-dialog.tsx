"use client";
import { useRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import { DownloadIcon, QrCodeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type QRCodeDialogProps = {
  url: string;
  slug: string;
  withLabel?: boolean;
};

export function QRCodeDialog({ url, slug, withLabel }: QRCodeDialogProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  function download() {
    if (!svgRef.current) return;
    const xml = new XMLSerializer().serializeToString(svgRef.current);
    const blob = new Blob([xml], { type: "image/svg+xml" });
    const href = URL.createObjectURL(blob);
    const anchor = Object.assign(document.createElement("a"), { href, download: `shortly-${slug}.svg` });
    anchor.click();
    URL.revokeObjectURL(href);
  }

  const trigger = withLabel ? (
    <Button type="button" variant="outline" />
  ) : (
    <Button type="button" variant="outline" size="icon-sm" className="size-9 border-border bg-card" aria-label={`Show QR code for ${slug}`} />
  );

  return (
    <Dialog>
      {withLabel ? (
        <DialogTrigger render={trigger}>
          <QrCodeIcon className="size-4" />
          QR code
        </DialogTrigger>
      ) : (
        <Tooltip>
          <TooltipTrigger
            render={
              <DialogTrigger render={trigger}>
                <QrCodeIcon className="size-4" />
              </DialogTrigger>
            }
          />
          <TooltipContent>QR code</TooltipContent>
        </Tooltip>
      )}
      <DialogContent className="sm:max-w-120">
        <DialogHeader>
          <DialogTitle>QR code</DialogTitle>
          <DialogDescription className="font-mono break-all">{url}</DialogDescription>
        </DialogHeader>
        <div className="mx-auto rounded-xl bg-white p-2 ring-1 ring-border">
          <QRCodeSVG
            ref={svgRef}
            value={url}
            size={224}
            marginSize={4}
            bgColor="#ffffff"
            fgColor="#000000"
            title={`QR code for ${url}`}
          />
        </div>
        <Button type="button" onClick={download} className="w-full" size="lg">
          <DownloadIcon className="size-4" />
          Download SVG
        </Button>
      </DialogContent>
    </Dialog>
  );
}
