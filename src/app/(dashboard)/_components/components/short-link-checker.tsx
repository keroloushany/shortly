"use client";
import { useId } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createShortLinkCheckerSchema } from "@/lib/schemas";
import type { z } from "zod";
import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const shortLinkCheckerSchema = createShortLinkCheckerSchema(() => window.location.origin);

export function ShortLinkChecker() {
  const id = useId();
  const form = useForm<z.infer<typeof shortLinkCheckerSchema>>({
    resolver: zodResolver(shortLinkCheckerSchema),
    defaultValues: { shortLink: "" },
  });

  function onSubmit({ shortLink }: z.infer<typeof shortLinkCheckerSchema>) {
    window.location.assign(shortLink);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full rounded-xl border border-success/20 bg-success-background/30 px-4 py-3">
      <FieldGroup>
        <Controller
          name="shortLink"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="grid gap-3 sm:grid-cols-[1fr_minmax(0,1.05fr)_auto] sm:items-center">
              <div className="flex items-center gap-3">
                <SearchIcon aria-hidden="true" className="size-5 shrink-0 text-success" />
                <div>
                  <FieldLabel htmlFor={id} className="text-sm font-bold text-success-foreground">Try another short link</FieldLabel>
                  <FieldDescription id={id + "-hint"} className="text-xs text-secondary-foreground">Open a Shortly link.</FieldDescription>
                </div>
              </div>
              <Input
                {...field}
                id={id}
                placeholder="/r/your-link"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? id + "-error" : id + "-hint"}
              />
              <Button variant="outline" type="submit" className="border-border bg-card">Check</Button>
              {fieldState.invalid && <FieldError id={id + "-error"} errors={[fieldState.error]} className="sm:col-span-3" />}
            </Field>
          )}
        />
      </FieldGroup>
    </form>
  );
}
