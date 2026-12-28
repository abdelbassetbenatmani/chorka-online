"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@chorka/ui/components/breadcrumb";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@chorka/ui/components/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@chorka/ui/components/pagination";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@chorka/ui/components/sidebar";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@chorka/ui/components/tabs";
import {
  ChartLineUpIcon,
  ClockCounterClockwiseIcon,
  HouseIcon,
  StorefrontIcon,
} from "@phosphor-icons/react";
import { Demo } from "./demo";

const PAGES = [
  { title: "Tableau de bord", Icon: HouseIcon },
  { title: "Boutiques", Icon: StorefrontIcon, count: 24 },
  { title: "Résultats", Icon: ChartLineUpIcon },
  { title: "Historique", Icon: ClockCounterClockwiseIcon },
];

export function NavigationDemos() {
  return (
    <>
      <Demo name="sidebar" wide>
        <SidebarProvider className="h-80 min-h-0 overflow-hidden rounded-md border">
          <Sidebar collapsible="none" className="border-e">
            <SidebarHeader className="px-4 pt-4 font-heading font-semibold">
              Chorka
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Investisseur</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {PAGES.map(({ title, Icon, count }, index) => (
                      <SidebarMenuItem key={title}>
                        <SidebarMenuButton isActive={index === 0}>
                          <Icon />
                          <span>{title}</span>
                        </SidebarMenuButton>
                        {count && <SidebarMenuBadge>{count}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="px-4 pb-4 text-xs text-muted-foreground">
              Amine Benali
            </SidebarFooter>
          </Sidebar>
          <p className="p-6 text-xs text-muted-foreground max-sm:hidden">
            Le contenu de la page
          </p>
        </SidebarProvider>
      </Demo>
      <Demo name="tabs">
        <Tabs defaultValue="month" className="w-full">
          <TabsList>
            <TabsTrigger value="month">Ce mois</TabsTrigger>
            <TabsTrigger value="year">Cette année</TabsTrigger>
          </TabsList>
          <TabsContent value="month">Résultat de janvier</TabsContent>
          <TabsContent value="year">Résultat de 2026</TabsContent>
        </Tabs>
        <Tabs defaultValue="all" className="w-full">
          <TabsList variant="line">
            <TabsTrigger value="all">Tout</TabsTrigger>
            <TabsTrigger value="in">Dépôts</TabsTrigger>
            <TabsTrigger value="out">Retraits</TabsTrigger>
          </TabsList>
        </Tabs>
      </Demo>
      <Demo name="breadcrumb, pagination, navigation-menu">
        <Breadcrumb className="w-full">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#navigation">Boutiques</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Maison</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#navigation" text="Précédent" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#navigation" isActive>
                1
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#navigation">2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#navigation" text="Suivant" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Investir</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#navigation">
                  Les niveaux
                </NavigationMenuLink>
                <NavigationMenuLink href="#navigation">
                  Les risques
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#navigation">Aide</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </Demo>
    </>
  );
}
