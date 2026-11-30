import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getSessionUser, safeInternalPath } from "@/lib/session";

import { Skeleton } from "@/components/ui/skeleton";
import { AuthFormCard } from "@/app/(auth)/_components/auth-form-card";
import { AuthShell } from "@/app/(auth)/_components/auth-shell";
import { SignInForm } from "@/app/(auth)/_components/sign-in-form";

export const metadata: Metadata = { title: "Sign in" };

async function SignInContent({ searchParams }: { searchParams: PageProps<"/sign-in">["searchParams"] }) {
  const { next } = await searchParams;
  const target = safeInternalPath(typeof next === "string" ? next : undefined);
  if (await getSessionUser()) redirect(target);
  return <SignInForm next={target} />;
}

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <AuthShell
      title={
        <>
          Welcome back to <span className="shortly-underline">Shortly.</span>
        </>
      }
      description="Sign in to manage your links, copy short URLs and check click counts."
    >
      <AuthFormCard title="Sign in to your account" description="Continue to Shortly to manage your links.">
        <Suspense fallback={<Skeleton className="h-72 w-full" />}>
          <SignInContent searchParams={searchParams} />
        </Suspense>
      </AuthFormCard>
    </AuthShell>
  );
}
