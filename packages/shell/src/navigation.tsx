"use client";

import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@chorka/ui/components/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export interface NavigationItem {
  href: string;
  label: string;
  icon: ReactNode;
}

export function Navigation({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenu className="gap-1">
      {items.map(({ href, label, icon }) => {
        // A store's own page, /stores/12, also belongs to /stores.
        const isActive = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              render={<Link href={href} />}
              isActive={isActive}
              aria-current={pathname === href ? "page" : undefined}
              tooltip={label}
              className="h-10 text-sm [&_svg]:size-4.5"
              onClick={() => setOpenMobile(false)}
            >
              {icon}
              <span>{label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

/** Closes the phone menu after a tap on the logo, like the links below it. */
export function MenuLogo({ children }: { children: ReactNode }) {
  const { setOpenMobile } = useSidebar();

  return (
    // When the sidebar is closed, only the sign of the logo has room.
    <SidebarHeader
      className="h-16 justify-center overflow-hidden px-2.5"
      onClick={() => setOpenMobile(false)}
    >
      {children}
    </SidebarHeader>
  );
}
