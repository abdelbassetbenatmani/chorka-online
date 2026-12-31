import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@chorka/ui/components/sidebar";
import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { LogoutItem } from "./logout-item";
import { MenuLogo, Navigation, type NavigationItem } from "./navigation";
import { ThemeMenu } from "./theme-menu";

interface Props {
  logo: ReactNode;
  navigation: NavigationItem[];
  user: { name: string; email: string };
  children: ReactNode;
}

/** The frame of the private pages: a sidebar, or a menu that slides in on a phone. */
export async function AppShell({ logo, navigation, user, children }: Props) {
  // The sidebar component writes this cookie when it opens or closes.
  const isOpen = (await cookies()).get("sidebar_state")?.value !== "false";

  return (
    <SidebarProvider defaultOpen={isOpen}>
      <a
        href="#content"
        className="fixed start-4 top-3 z-50 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground not-focus:sr-only"
      >
        Aller au contenu
      </a>
      <Sidebar collapsible="icon">
        <MenuLogo>{logo}</MenuLogo>
        <SidebarContent>
          <nav aria-label="Menu principal">
            <SidebarGroup>
              <Navigation items={navigation} />
            </SidebarGroup>
          </nav>
        </SidebarContent>
        <SidebarFooter className="border-t border-sidebar-border">
          <div className="px-2 pt-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <LogoutItem />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b bg-background px-2 md:px-4">
          <SidebarTrigger size="icon" aria-label="Ouvrir ou fermer le menu" />
          <div className="md:hidden">{logo}</div>
          <div className="ms-auto">
            <ThemeMenu />
          </div>
        </header>
        <main
          id="content"
          tabIndex={-1}
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 outline-none md:px-8 md:py-10"
        >
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
