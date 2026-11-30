"use client";

import {
  BarChart3Icon,
  ExternalLinkIcon,
  MoreHorizontalIcon,
  PauseIcon,
  PencilIcon,
  PlayIcon,
  Trash2Icon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { CopyButton } from "@/components/shared/copy-button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { deleteLink, setLinkEnabled } from "../actions";
import type { LinkDto } from "../types";
import { QRCodeDialog } from "./qr-code-dialog";

export function ShortLinkQuickActions({ link }: { link: LinkDto }) {
  return (
    <div className="flex shrink-0 items-center">
      <CopyButton value={link.shortUrl} variant="ghost" size="icon-sm" ariaLabel={`Copy short link ${link.slug}`} />
      <Tooltip>
        <TooltipTrigger render={<a href={link.shortUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${link.slug} in a new tab`} className={buttonVariants({ variant: "ghost", size: "icon-sm" })} />}>
          <ExternalLinkIcon aria-hidden="true" className="size-4" />
        </TooltipTrigger>
        <TooltipContent>Open link</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function LinkRowActions({ link }: { link: LinkDto }) {
  const router = useRouter();
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const deleteTrigger = useRef<HTMLButtonElement>(null);
  const returnToDelete = useRef(false);
  const cancelDelete = useRef<HTMLButtonElement>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [pending, startTransition] = useTransition();

  const expiredByDate = link.expiresAt !== null && new Date(link.expiresAt) <= new Date();
  const canToggle = link.enabled || !expiredByDate;

  function toggle() {
    startTransition(async () => {
      try {
        const result = await setLinkEnabled(link.id, !link.enabled);
        if (result.ok) toast.success(link.enabled ? "Link disabled" : "Link enabled");
        else toast.error(result.error);
      } catch {
        toast.error("Couldn’t update the link. Try again.");
      }
    });
  }

  function remove() {
    startTransition(async () => {
      try {
        const result = await deleteLink(link.id);
        if (result.ok) {
          toast.success("Link deleted");
          setConfirmingDelete(false);
          router.refresh();
        } else {
          toast.error(result.error);
        }
      } catch {
        toast.error("Couldn’t delete the link. Try again.");
      }
    });
  }

  return (
    <div className="flex items-center justify-end gap-1.5">
      <QRCodeDialog url={link.shortUrl} slug={link.slug} />
      <Link href={`/dashboard/links/${link.id}/edit`} aria-label={`Edit ${link.slug}`} className={buttonVariants({ variant: "outline", size: "icon-sm", className: "hidden size-9 border-border bg-card xl:inline-flex" })}><PencilIcon aria-hidden="true" /></Link>
      {canToggle ? (
        <Button variant="outline" size="icon-sm" disabled={pending} aria-label={`${link.enabled ? "Disable" : "Enable"} ${link.slug}`} className="hidden size-9 border-border bg-card xl:inline-flex" onClick={toggle}>
          {link.enabled ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
        </Button>
      ) : null}
      <Button ref={deleteTrigger} variant="outline" size="icon-sm" disabled={pending} aria-label={`Delete ${link.slug}`} className="hidden size-9 border-error/20 bg-error-background/35 text-error xl:inline-flex" onClick={() => { returnToDelete.current = true; setConfirmingDelete(true); }}><Trash2Icon aria-hidden="true" /></Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button ref={menuTrigger} variant="outline" size="icon-sm" className="size-9 border-border bg-card" disabled={pending} aria-label={`More actions for ${link.slug}`} />}
        >
          <MoreHorizontalIcon className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem render={<Link href={`/dashboard/links/${link.id}/analytics`} />}>
            <BarChart3Icon className="size-4" />
            Analytics
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={`/dashboard/links/${link.id}/edit`} />}>
            <PencilIcon className="size-4" />
            Edit
          </DropdownMenuItem>
          {canToggle ? (
            <DropdownMenuItem onClick={toggle}>
              {link.enabled ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
              {link.enabled ? "Disable" : "Enable"}
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => { returnToDelete.current = false; setConfirmingDelete(true); }}>
            <Trash2Icon className="size-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog
        open={confirmingDelete}
        onOpenChange={(open) => {
          if (!pending) setConfirmingDelete(open);
        }}
      >
        <AlertDialogContent initialFocus={cancelDelete} finalFocus={() => returnToDelete.current ? deleteTrigger.current : menuTrigger.current}>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this link?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-mono">/r/{link.slug}</span> will stop working and its click history will be removed.
              This can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel render={<Button ref={cancelDelete} variant="outline" />} disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={remove} disabled={pending}>
              {pending ? "Deleting…" : "Delete link"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
