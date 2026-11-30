"use client";
import { useEffect, useId, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { endOfDay, startOfToday } from "date-fns";
import { toast } from "sonner";
import { linkFormSchema } from "@/lib/schemas";
import { createLink, updateLink } from "../actions";
import type { LinkDto } from "../types";
import type { z } from "zod";
import { ShortLinkResult } from "./short-link-result";
import { CalendarIcon, CheckIcon, ChevronDownIcon, LinkIcon, PlusIcon, SparklesIcon, XIcon } from "lucide-react";
import { ThemeImage } from "@/components/shared/theme-image";
import { LocalDate } from "@/components/shared/local-date";
import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";

type FormValues = z.infer<typeof linkFormSchema>;

type LinkFormProps = {
  shortPrefix: string;
  link?: LinkDto;
};

export function LinkForm({ shortPrefix, link }: LinkFormProps) {
  const router = useRouter();
  const isEdit = Boolean(link);
  const slugId = useId();
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [created, setCreated] = useState<LinkDto | null>(null);

  const {
    clearErrors,
    handleSubmit,
    setError,
    control,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(linkFormSchema),
    mode: "onBlur",
    defaultValues: { destinationUrl: link?.destinationUrl ?? "", slug: link?.slug ?? "", enabled: link?.enabled ?? true, expiresAt: link?.expiresAt ?? null },
  });
  const slug = useWatch({ control, name: "slug" });

  useEffect(() => {
    if (!isDirty || created) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty, created]);

  async function onSubmit(values: FormValues) {
    setFormError(null);

    try {
      const result = link
        ? await updateLink(link.id, { destinationUrl: values.destinationUrl, expiresAt: values.expiresAt, enabled: values.enabled })
        : await createLink({ destinationUrl: values.destinationUrl, slug: values.slug || undefined, expiresAt: values.expiresAt });

      if (!result.ok) {
        if (result.field) setError(result.field, { message: result.error });
        else setFormError(result.error);
        return;
      }
      if (link) {
        toast.success("Changes saved");
        reset(values);
        router.push("/dashboard");
      } else {
        setCreated(result.data);
      }
    } catch {
      setFormError("Couldn't reach the server. Your input is still here, so try again.");
    }
  }

  if (created) {
    return (
      <div className="motion-enter flex max-w-3xl flex-col gap-6 rounded-[13px] border bg-card/90 p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-5">
          <ThemeImage name="link-created.svg" width={480} height={340} className="w-36 shrink-0" />
          <div>
            <h2 className="font-sans text-[22px]/7 font-extrabold">Link created</h2>
            <p className="mt-1 text-muted-foreground">Share it anywhere. Copy it or scan the QR code below.</p>
          </div>
        </div>
        <ShortLinkResult shortUrl={created.shortUrl} slug={created.slug} heading="Your short link is ready" />
        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            Done
          </Link>
          <Link href={`/dashboard/links/${created.id}/analytics`} className={buttonVariants({ variant: "outline", size: "lg" })}>
            View analytics
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={() => {
              setCreated(null);
              reset({ destinationUrl: "", slug: "", enabled: true, expiresAt: null });
            }}
          >
            Create another
          </Button>
        </div>
      </div>
    );
  }

  const expiredAlready = Boolean(link?.expiresAt && new Date(link.expiresAt) <= new Date());

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="motion-enter flex flex-col gap-6 rounded-[13px] border bg-card/90 p-6 shadow-sm"
      >
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <LinkIcon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-sans text-[22px]/7 font-extrabold">Link details</h2>
            <p className="text-sm text-muted-foreground">
              {isEdit ? "Update where this link goes and when it stops working." : "Configure your short link and customize how it works."}
            </p>
          </div>
        </div>

        <FieldGroup>
          {formError ? (
            <p role="alert" className="motion-feedback rounded-lg border border-error/30 bg-error-background px-3 py-2 text-sm font-medium text-error-foreground">
              {formError}
            </p>
          ) : null}

          <Controller
            name="destinationUrl"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="destinationUrl">
                  Destination URL <span aria-hidden="true" className="text-error">*</span>
                </FieldLabel>
                <div className="relative">
                  <LinkIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="destinationUrl"
                    type="url"
                    inputMode="url"
                    autoComplete="off"
                    required
                    placeholder="https://example.com/a/very/long/page"
                    className="pl-9"
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? "destinationUrl-error" : undefined}
                    {...field}
                  />
                </div>
                {fieldState.invalid ? <FieldError id="destinationUrl-error" errors={[fieldState.error]} /> : null}
              </Field>
            )}
          />

          <div className="grid gap-5 2xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <Controller
              name="slug"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={slugId}>Custom slug</FieldLabel>
                  <div className="flex">
                    <span className="flex h-11 max-w-[55%] shrink-0 items-center rounded-l-[10px] border border-input border-r-0 bg-muted px-3 font-mono text-sm text-secondary-foreground">
                      <span className="truncate" title={shortPrefix}>{shortPrefix.replace(/^https?:\/\//, "")}</span>
                    </span>
                    <Input
                      id={slugId}
                      autoComplete="off"
                      spellCheck={false}
                      readOnly={isEdit}
                      placeholder="optional"
                      className="min-w-0 rounded-l-none font-mono read-only:bg-muted/50"
                      aria-invalid={fieldState.invalid}
                      aria-describedby={fieldState.invalid ? `${slugId}-error` : `${slugId}-hint`}
                      {...field}
                    />
                  </div>
                  {fieldState.invalid ? (
                    <FieldError id={`${slugId}-error`} errors={[fieldState.error]} />
                  ) : (
                    <FieldDescription id={`${slugId}-hint`}>
                      {isEdit ? "The slug can’t be changed after creation." : "Leave empty to generate one. 3–32 letters, numbers, - or _."}
                    </FieldDescription>
                  )}
                </Field>
              )}
            />

            <Controller
              name="expiresAt"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="expiresAt">Expiration</FieldLabel>
                  <div className="flex gap-2">
                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                      <PopoverTrigger
                        render={
                          <Button
                            id="expiresAt"
                            ref={field.ref}
                            onBlur={field.onBlur}
                            type="button"
                            variant="outline"
                            size="lg"
                            className="min-w-0 flex-1 justify-start border-input font-normal dark:border-input"
                            aria-invalid={fieldState.invalid}
                            aria-describedby={fieldState.invalid ? "expiresAt-error" : "expiresAt-hint"}
                          />
                        }
                      >
                        <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
                        <span className="truncate">
                          {field.value ? (
                            <LocalDate iso={field.value} withTime={!fieldState.isDirty} />
                          ) : (
                            <span className="text-muted-foreground">No expiration</span>
                          )}
                        </span>
                        <ChevronDownIcon aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted-foreground" />
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={field.value ? new Date(field.value) : undefined}
                          onSelect={(date) => {
                            field.onChange(date ? endOfDay(date).toISOString() : null);
                            clearErrors("expiresAt");
                            setCalendarOpen(false);
                          }}
                          disabled={{ before: startOfToday() }}
                          defaultMonth={field.value ? new Date(field.value) : undefined}
                        />
                      </PopoverContent>
                    </Popover>
                    {field.value ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-lg"
                        aria-label="Clear expiration"
                        onClick={() => {
                          field.onChange(null);
                          clearErrors("expiresAt");
                        }}
                      >
                        <XIcon className="size-4" />
                      </Button>
                    ) : null}
                  </div>
                  {fieldState.invalid ? (
                    <FieldError id="expiresAt-error" errors={[fieldState.error]} />
                  ) : (
                    <FieldDescription id="expiresAt-hint">
                      {expiredAlready && !fieldState.isDirty
                        ? "This link has expired. Pick a new date to bring it back."
                        : "Ends at 11:59 PM on the chosen day, in your time zone."}
                    </FieldDescription>
                  )}
                </Field>
              )}
            />
          </div>

          {isEdit ? (
            <Controller
              name="enabled"
              control={control}
              render={({ field, fieldState }) => (
                <Field orientation="horizontal" data-invalid={fieldState.invalid} className="items-center justify-between rounded-lg border border-link/35 bg-accent/45 p-4">
                  <div>
                    <FieldLabel htmlFor="enabled">Link enabled</FieldLabel>
                    <FieldDescription>Disabled links show an “unavailable” page instead of redirecting.</FieldDescription>
                  </div>
                  <Switch
                    id="enabled"
                    name={field.name}
                    ref={field.ref}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                    aria-describedby={fieldState.invalid ? "enabled-error" : undefined}
                  />
                  {fieldState.invalid && <FieldError id="enabled-error" errors={[fieldState.error]} />}
                </Field>
              )}
            />
          ) : null}
        </FieldGroup>

        <div className="flex flex-wrap justify-end gap-3 border-t pt-6">
          <Link href="/dashboard" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Cancel
          </Link>
          <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? <Spinner /> : isEdit ? null : <PlusIcon aria-hidden="true" />}
            {isSubmitting ? "Saving…" : isEdit ? "Save changes" : "Create link"}
          </Button>
        </div>
      </form>

      <aside className="flex flex-col gap-6" aria-label="Preview and tips">
        <div className="rounded-[13px] border bg-card/90 p-6 shadow-sm">
          <h2 className="flex items-center gap-2 font-sans text-[22px]/7 font-extrabold">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <LinkIcon className="size-5" aria-hidden="true" />
            </span>
            Short link preview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isEdit ? "This is the link people will use." : "This is what your short link will look like once created."}
          </p>
          {link ? (
            <div className="mt-5"><ShortLinkResult shortUrl={link.shortUrl} slug={link.slug} heading="Current short link" /></div>
          ) : (
            <p className="mt-5 rounded-xl border border-link/15 bg-accent/60 px-4 py-5 text-lg font-semibold break-all text-link">
              {shortPrefix.replace(/^https?:\/\//, "")}
              <span key={slug ? "custom" : "generated"} className={slug ? "motion-feedback font-semibold text-link" : "motion-feedback text-secondary-foreground italic"}>{slug || "generated-for-you"}</span>
            </p>
          )}
        </div>
        <div className="rounded-[13px] border bg-card/90 p-6 shadow-sm">
          <h2 className="flex items-center gap-2 font-sans text-[22px]/7 font-extrabold">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <SparklesIcon className="size-5" aria-hidden="true" />
            </span>
            Tips for a great link
          </h2>
          <ul className="mt-3 divide-y text-sm text-muted-foreground">
            {[
              ["Use a clear, relevant slug", "Keep it short, memorable and easy to share."],
              ["Check your destination", "Use the full URL of the page you want people to open."],
              ["Set an expiration (optional)", "Use a date for time-sensitive links."],
              ["Share with a QR code", "Download a scannable QR code once your link is saved."],
            ].map(([title, description]) => (
              <li key={title} className="flex items-center gap-4 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-link"><CheckIcon className="size-5" aria-hidden="true" /></span>
                <div><p className="font-bold text-foreground">{title}</p><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
