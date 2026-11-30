"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

function currentPage(pathname: string) {
  if (pathname.endsWith("/links/new")) return "Create link";
  if (pathname.endsWith("/edit")) return "Edit link";
  if (pathname.endsWith("/analytics")) return "Analytics";
  return null;
}

export function DashboardBreadcrumb() {
  const page = currentPage(usePathname());
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          {page ? <BreadcrumbLink render={<Link href="/dashboard" />}>Links</BreadcrumbLink> : <BreadcrumbPage>Links</BreadcrumbPage>}
        </BreadcrumbItem>
        {page ? (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
