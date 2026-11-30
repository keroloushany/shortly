import { Suspense } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { DashboardBreadcrumb } from "@/components/layout/dashboard-breadcrumb";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <SidebarProvider style={{ "--sidebar-width": "252px" } as React.CSSProperties}>
      <AppSidebar />
      <SidebarInset id="main" tabIndex={-1} className="shortly-surface relative min-w-0">
        <header className="z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 px-4 sm:px-8 lg:absolute lg:top-4 lg:right-8 lg:h-14 lg:border-0 lg:bg-transparent lg:px-0">
          <SidebarTrigger className="md:hidden" aria-label="Open navigation" />
          <Suspense fallback={null}>
            <div className="lg:hidden"><DashboardBreadcrumb /></div>
          </Suspense>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 px-4 py-6 sm:px-8 lg:pt-5.75">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
