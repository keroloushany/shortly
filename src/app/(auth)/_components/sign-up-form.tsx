"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { authClient } from "@/lib/auth-client";
import { signUpSchema } from "@/lib/schemas";
import { describeAuthError } from "./auth-errors";
import type { z } from "zod";
import { PasswordInput } from "@/components/shared/password-input";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type Values = z.infer<typeof signUpSchema>;

export function SignUpForm({ next }: { next: string; }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<Values>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  async function onSubmit(values: Values) {
    setFormError(null);
    try {
      const { error } = await authClient.signUp.email(values);
      if (error) {
        setFormError(describeAuthError(error, "We couldn't create your account. Please try again."));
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
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input
                id="name"
                autoComplete="name"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? "name-error" : undefined}
                {...field}
              />
              {fieldState.invalid ? <FieldError id="name-error" errors={[fieldState.error]} /> : null}
            </Field>
          )}
        />
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? "email-error" : undefined}
                {...field}
              />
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
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? "password-error" : "password-hint"}
                {...field}
              />
              {fieldState.invalid ? (
                <FieldError id="password-error" errors={[fieldState.error]} />
              ) : (
                <FieldDescription id="password-hint">At least 8 characters.</FieldDescription>
              )}
            </Field>
          )}
        />
        <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="h-12 w-full">
          {isSubmitting ? <Spinner /> : null}
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href={next === "/dashboard" ? "/sign-in" : `/sign-in?next=${encodeURIComponent(next)}`}
            className="font-semibold text-link hover:underline"
          >
            Sign in
          </Link>
        </p>
      </FieldGroup>
    </form>
  );
}
