"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { MotionIcon } from "./motion-feedback";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type CopyButtonProps = {
  value: string;
  label?: string;
  ariaLabel?: string;
  variant?: "outline" | "ghost" | "secondary";
  size?: "default" | "icon" | "icon-lg" | "icon-sm";
};

export function CopyButton({
  value,
  label,
  ariaLabel = "Copy link",
  variant = "outline",
  size,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const [, copyToClipboard] = useCopyToClipboard();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  async function copy() {
    const success = await copyToClipboard(value);

    if (!success) {
      toast.error("Couldn't copy automatically. Select the link and copy it manually.");
      return;
    }

    setCopied(true);
    toast.success("Link copied to clipboard");

    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  const Icon = copied ? CheckIcon : CopyIcon;

  const button = (
    <Button
      type="button"
      variant={variant}
      size={size ?? (label ? "default" : "icon")}
      onClick={copy}
      aria-label={label ? undefined : ariaLabel}
    >
      <MotionIcon state={copied ? "copied" : "copy"}>
        <Icon className="size-4" />
      </MotionIcon>

      {label ? (copied ? "Copied" : label) : null}
    </Button>
  );

  if (label) return button;

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>
        {copied ? "Copied" : ariaLabel}
      </TooltipContent>
    </Tooltip>
  );
}