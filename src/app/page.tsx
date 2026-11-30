import Link from "next/link";
import { ArrowRightIcon, BarChart3Icon, CheckIcon, LinkIcon, QrCodeIcon } from "lucide-react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { DashboardPreview } from "@/components/shared/dashboard-preview";
import { InViewCard } from "@/components/shared/motion-feedback";
import { ThemeImage } from "@/components/shared/theme-image";
import { buttonVariants } from "@/components/ui/button";
import { HeroShortener } from "@/app/(dashboard)/_components/components/hero-shortener";

const FEATURES = [
  {
    Icon: LinkIcon,
    title: "Custom slugs",
    body: "Pick a memorable ending like /r/launch, or let Shortly generate one for you.",
  },
  {
    Icon: QrCodeIcon,
    title: "QR codes",
    body: "Every link has a scannable QR code you can download as an SVG and share.",
  },
  {
    Icon: BarChart3Icon,
    title: "Click analytics",
    body: "See daily click counts for each link. Clicks count redirect requests.",
  },
];

const STEPS = ["Paste a URL", "Choose a short slug", "Share or download a QR code", "Track daily clicks"];

export default function LandingPage() {
  return (
    <div className="relative isolate overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-160 bg-[radial-gradient(60rem_30rem_at_80%_10%,var(--accent),transparent_70%)]"
      />
      <PublicHeader />
      <main id="main" tabIndex={-1}>
        <section className="mx-auto grid w-full max-w-364 items-center gap-12 px-4 pt-10 pb-16 sm:px-8 lg:grid-cols-[48fr_52fr] lg:gap-24 lg:px-11 lg:pt-9 lg:pb-13">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl/11 font-extrabold tracking-[-0.035em] sm:text-5xl/14 lg:text-[58px]/15">
              Shorten links,<br className="hidden lg:block" /> <span className="shortly-underline">share everywhere.</span>
            </h1>
            <p className="max-w-xl text-lg/7 text-muted-foreground">
              Turn long URLs into short, memorable links. Share them anywhere and see how they perform.
            </p>
            <HeroShortener />
          </div>
          <div className="min-w-0">
            <DashboardPreview />
          </div>
        </section>

        <section id="features" aria-label="Features" className="mx-auto w-full max-w-364 scroll-mt-8 px-4 pb-8 sm:px-8">
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {FEATURES.map(({ Icon, title, body }, index) => (
              <InViewCard key={title} index={index} className="motion-card flex gap-4 rounded-[14px] border bg-card/80 px-5 py-3 shadow-sm">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-sans text-xl/7 font-bold">{title}</h2>
                  <p className="mt-0.5 text-sm/5 text-secondary-foreground">{body}</p>
                </div>
              </InViewCard>
            ))}
          </ul>
        </section>

        <ul aria-label="How Shortly works" className="mx-auto mb-9 grid min-h-11 max-w-364 grid-cols-2 gap-y-4 px-4 text-sm text-secondary-foreground sm:px-8 lg:grid-cols-4 lg:divide-x">
          {STEPS.map((step) => (
            <li key={step} className="flex items-center justify-center gap-2 px-2 font-semibold">
              <CheckIcon className="size-4 shrink-0 text-link" aria-hidden="true" /> {step}
            </li>
          ))}
        </ul>
        <section className="mx-auto w-full max-w-364 px-4 pb-8 sm:px-8">
          <div className="relative isolate flex flex-col items-center gap-2 overflow-hidden rounded-3xl bg-accent/75 px-6 py-4 text-center">
            <ThemeImage name="background-waves.svg" width={1200} height={320} className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-full w-full object-cover" />
            <h2 className="text-3xl/9 font-extrabold">Ready to simplify your links?</h2>
            <p className="max-w-lg text-secondary-foreground">Create an account and shorten your first link in seconds.</p>
            <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "min-w-48" })}>
              Get started <ArrowRightIcon aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
