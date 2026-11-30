import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthFormCard } from "@/app/(auth)/_components/auth-form-card";
import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { SignUpForm } from "@/app/(auth)/_components/sign-up-form";
import { getSessionUser, safeInternalPath } from "@/lib/session";

export const metadata: Metadata = { title: "Create account" };

async function SignUpContent({ searchParams }: { searchParams: PageProps<"/sign-up">["searchParams"] }) {
  const { next } = await searchParams;
  const target = safeInternalPath(typeof next === "string" ? next : undefined);
  if (await getSessionUser()) redirect(target);
  return <SignUpForm next={target} />;
}

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <AuthShell
      title={
        <>
          Short links, <span className="text-link">made simple.</span>
        </>
      }
      description="Create an account to shorten URLs, add custom slugs and keep track of your links."
    >
      <AuthFormCard title="Create your account" description="It only takes a moment.">
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <SignUpContent searchParams={searchParams} />
        </Suspense>
      </AuthFormCard>
    </AuthShell>
  );
}
