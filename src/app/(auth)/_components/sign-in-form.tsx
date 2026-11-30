"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/lib/auth-client";
import { signInSchema } from "@/lib/schemas";
import { describeAuthError } from "./auth-errors";
import type { z } from "zod";
import { MailIcon, ShieldCheckIcon } from "lucide-react";
import { PasswordInput } from "@/components/shared/password-input";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type Values = z.infer<typeof signInSchema>;

export function SignInForm({ next }: { next: string; }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<Values>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: Values) {
    setFormError(null);
    try {
      const { error } = await authClient.signIn.email(values);
      if (error) {
        setFormError(describeAuthError(error, "We couldn't sign you in. Please try again."));
        return;
      }
      router.replace(next);
      router.refresh();
    } catch {
      setFormError("Can't reach the server. Check your connection and try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        {formError ? (
          <p
            role="alert"
            className="motion-feedback rounded-lg border border-error/30 bg-error-background px-3 py-2 text-sm font-medium text-error-foreground"
          >
            {formError}
          </p>
        ) : null}
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <div className="relative">
                <MailIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="h-12 pl-12 text-base"
                  aria-invalid={fieldState.invalid}
                  aria-describedby={fieldState.invalid ? "email-error" : undefined}
                  {...field}
                />
              </div>
              {fieldState.invalid ? <FieldError id="email-error" errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? "password-error" : undefined}
                {...field}
              />
              {fieldState.invalid ? <FieldError id="password-error" errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="h-12 w-full text-base xl:mt-5">
          {isSubmitting ? <Spinner /> : null}
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
        <p className="text-center text-sm text-muted-foreground xl:mt-8">
          Don’t have an account?{" "}
          <Link
            href={next === "/dashboard" ? "/sign-up" : `/sign-up?next=${encodeURIComponent(next)}`}
            className="font-semibold text-link hover:underline"
          >
            Create an account
          </Link>
        </p>
        <div className="mt-1 flex items-center gap-4 xl:mt-4 rounded-2xl bg-accent/65 p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-link">
            <ShieldCheckIcon aria-hidden="true" className="size-6" />
          </span>
          <div>
            <p className="text-sm font-bold">Your links are managed from your account</p>
            <p className="text-sm text-secondary-foreground">Sign in to edit destinations, download QR codes and see clicks.</p>
          </div>
        </div>
      </FieldGroup>
    </form>
  );
}
