import { BarChart3Icon, LinkIcon, HomeIcon, QrCodeIcon } from "lucide-react";
import Link from "next/link";
import { PublicStatePage } from "@/components/shared/public-state-page";
import { ShortLinkChecker } from "@/app/(dashboard)/_components/components/short-link-checker";
import { buttonVariants } from "@/components/ui/button";

export function NotFoundContent() {
  const FEATURES = [
    { Icon: LinkIcon, title: "Create your own links", text: "Turn long URLs into short, memorable links." },
    { Icon: BarChart3Icon, title: "Track performance", text: "See daily click counts for each short link." },
    { Icon: QrCodeIcon, title: "Use QR codes", text: "Download a scannable QR code for any link you create." },
  ]


  return (
    <PublicStatePage
      split
      image="404-not-found.svg"
      details={<><ShortLinkChecker /></>}
      footer={
        <ul aria-label="Shortly features" className="mx-auto mb-20 grid w-[86%] max-w-7xl gap-6 border-t py-7 lg:grid-cols-3 lg:divide-x lg:gap-0">
          {FEATURES.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-5 lg:px-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-accent text-link">
                <Icon aria-hidden="true" className="size-7" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold">{title}</h2>
                <p className="text-sm text-secondary-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      }
      eyebrow={
        <span className="inline-flex items-center gap-3 rounded-full bg-accent py-2 pr-5 pl-4 text-base font-semibold">
          <span className="text-accent-foreground">404</span>
          <span>Link not found</span>
        </span>
      }
      title={
        <>
          Short link <span className="shortly-underline">not found.</span>
        </>
      }
      description="The short link you're looking for doesn't exist, may have been removed, or has expired."
    >
      <Link href="/" className={buttonVariants({ size: "lg", className: "h-12 sm:min-w-48" })}>
        <HomeIcon className="size-4" />
        Back to home
      </Link>
      <Link href="/dashboard/links/new" className={buttonVariants({ variant: "outline", size: "lg", className: "h-12 sm:min-w-56 border-border bg-card" })}>
        <LinkIcon className="size-4" />
        Create a short link
      </Link>
    </PublicStatePage>
  );
}
