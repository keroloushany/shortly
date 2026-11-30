"use client";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { heroShortenerSchema } from "@/lib/schemas";
import { authClient } from "@/lib/auth-client";
import { createLink } from "../actions";
import type { z } from "zod";
import type { LinkDto } from "../types";
import { ShortLinkResult } from "./short-link-result";
import { ArrowRightIcon, LinkIcon } from "lucide-react";
import { MotionIcon } from "@/components/shared/motion-feedback";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export function HeroShortener() {
  const router = useRouter();
  const inputId = useId();
  const errorId = useId();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [created, setCreated] = useState<LinkDto | null>(null);
  const form = useForm<z.infer<typeof heroShortenerSchema>>({
    resolver: zodResolver(heroShortenerSchema),
    defaultValues: { destinationUrl: "" },
  });
  const pending = form.formState.isSubmitting;

  async function onSubmit({ destinationUrl }: z.infer<typeof heroShortenerSchema>) {
    if (sessionPending) return;
    if (!session) {
      router.push("/sign-in?next=/dashboard/links/new");
      return;
    }

    try {
      const result = await createLink({ destinationUrl });
      if (result.ok) {
        setCreated(result.data);
        form.reset();
      } else {
        form.setError("destinationUrl", { message: result.error });
      }
    } catch {
      form.setError("destinationUrl", { message: "Could not reach the server. Your URL is still here. Try again." });
    }
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-2">
        <FieldGroup className="gap-2">
          <Controller
            name="destinationUrl"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="gap-2" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={inputId} className="sr-only">
                  Long URL to shorten
                </FieldLabel>
                <div className="flex flex-col gap-2 rounded-[13px] border bg-card p-1 shadow-sm sm:flex-row sm:items-center">
                  <div className="relative min-w-0 flex-1">
                    <LinkIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      {...field}
                      id={inputId}
                      type="url"
                      inputMode="url"
                      autoComplete="off"
                      placeholder="Paste a long URL here"
                      aria-invalid={fieldState.invalid}
                      aria-describedby={fieldState.invalid ? errorId : inputId + "-hint"}
                      className="h-11 w-full rounded-xl border-transparent bg-transparent dark:bg-transparent pr-4 pl-12 text-base outline-none placeholder:text-muted-foreground transition-shadow duration-150"
                    />
                  </div>
                  <Button type="submit" size="lg" className="sm:min-w-44" disabled={pending || sessionPending} aria-busy={pending}>
                    Shorten link
                    <MotionIcon state={pending ? "pending" : "idle"}>
                      {pending ? <Spinner className="size-5" /> : <ArrowRightIcon className="size-5" />}
                    </MotionIcon>
                  </Button>
                </div>
                {fieldState.invalid ? (
                  <FieldError id={errorId} errors={[fieldState.error]} className="px-1 font-medium" />
                ) : (
                  <FieldDescription id={inputId + "-hint"} className="motion-feedback px-1 text-sm text-muted-foreground">
                    {session ? "Your link is created instantly." : "Free to use. You’ll sign in to save and manage your links."}
                  </FieldDescription>
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </form>
      {created ? <ShortLinkResult key={created.id} shortUrl={created.shortUrl} slug={created.slug} /> : null}
    </div>
  );
}
