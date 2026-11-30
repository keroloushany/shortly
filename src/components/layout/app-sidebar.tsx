import { Suspense } from "react";
import { requireUser } from "@/lib/session";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { UserMenu } from "@/components/layout/user-menu";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

async function Account() {
  const user = await requireUser();
  return <UserMenu name={user.name} email={user.email} />;
}

export function AppSidebar() {
  return (
    <Sidebar className="**:data-[sidebar=sidebar]:isolate **:data-[sidebar=sidebar]:relative">
      <SidebarHeader className="shortly-sidebar absolute inset-0 -z-10 pointer-events-none" aria-hidden="true" />
      <SidebarHeader className="h-24 justify-center px-8">
        <BrandLogo href="/dashboard" className="text-[26px] [&_svg]:size-8" />
      </SidebarHeader>
      <SidebarContent className="px-3">
        <Suspense fallback={null}>
          <SidebarNav />
        </Suspense>
      </SidebarContent>
      <SidebarFooter className="shrink-0 border-t border-sidebar-border px-3 py-3">
        <Suspense fallback={<Skeleton className="h-14 w-full rounded-xl" />}>
          <Account />
        </Suspense>
      </SidebarFooter>
    </Sidebar>
  );
}
