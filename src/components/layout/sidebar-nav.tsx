"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3Icon, LinkIcon, PlusIcon } from "lucide-react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from "@/components/ui/sidebar";

const NAV = [
  { href: "/dashboard", label: "Links", Icon: LinkIcon, isActive: (path: string) => path.endsWith("/dashboard") },
  { href: "/dashboard/links/new", label: "Create link", Icon: PlusIcon, isActive: (path: string) => path.endsWith("/dashboard/links/new") },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu aria-label="Main" className="flex flex-col gap-1.5">
          {pathname.endsWith("/analytics") ? (
            <SidebarMenuItem>
              <SidebarMenuButton isActive className="h-12 gap-3 px-3 text-[15px] font-semibold" render={<Link href={pathname} aria-current="page" onClick={() => setOpenMobile(false)} />}>
                <BarChart3Icon className="size-5" /> Analytics
              </SidebarMenuButton>
            </SidebarMenuItem>
          ) : null}
          {NAV.map(({ href, label, Icon, isActive }) => {
            const active = isActive(pathname);
            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  isActive={active}
                  className="h-12 gap-3 px-3 text-[15px] font-semibold"
                  render={<Link href={href} aria-current={active ? "location" : undefined} onClick={() => setOpenMobile(false)} />}
                >
                  <Icon className="size-5" />
                  <span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
