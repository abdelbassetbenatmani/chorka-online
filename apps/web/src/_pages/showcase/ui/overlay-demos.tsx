"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@chorka/ui/components/alert-dialog";
import { Button } from "@chorka/ui/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@chorka/ui/components/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@chorka/ui/components/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@chorka/ui/components/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@chorka/ui/components/drawer";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@chorka/ui/components/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@chorka/ui/components/hover-card";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@chorka/ui/components/menubar";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@chorka/ui/components/popover";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@chorka/ui/components/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@chorka/ui/components/tooltip";
import { useState } from "react";
import { Demo } from "./demo";

export function OverlayDemos() {
  const [searching, setSearching] = useState(false);

  return (
    <>
      <Demo name="dialog, alert-dialog, sheet, drawer">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Dialog
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Envoyer le reçu</DialogTitle>
              <DialogDescription>
                Un administrateur le vérifie avant d’activer votre dépôt.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Annuler
              </DialogClose>
              <DialogClose render={<Button />}>Envoyer</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline" />}>
            Alert dialog
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Fermer cette boutique ?</AlertDialogTitle>
              <AlertDialogDescription>
                Elle ne comptera plus dans les prochains résultats.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                Fermer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            Sheet
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filtres</SheetTitle>
              <SheetDescription>Choisissez un secteur.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>
            Drawer
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Demander un retrait</DrawerTitle>
              <DrawerDescription>
                Possible à partir du 1er juillet 2026.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose render={<Button />}>Compris</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Demo>
      <Demo name="popover, hover-card, tooltip">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Popover
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Frais</PopoverTitle>
              <PopoverDescription>
                Rien à payer pendant un mois de perte.
              </PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
        <HoverCard>
          <HoverCardTrigger render={<Button variant="outline" />}>
            Hover card
          </HoverCardTrigger>
          <HoverCardContent>Boutique ouverte en janvier 2026.</HoverCardContent>
        </HoverCard>
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            Tooltip
          </TooltipTrigger>
          <TooltipContent>Une aide courte</TooltipContent>
        </Tooltip>
      </Demo>
      <Demo name="dropdown-menu, menubar, context-menu">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Dropdown menu
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
              <DropdownMenuItem>Profil</DropdownMenuItem>
              <DropdownMenuCheckboxItem defaultChecked>
                Notifications
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              Se déconnecter
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Boutiques</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Ajouter</MenubarItem>
              <MenubarItem>Exporter</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Résultats</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Publier le mois</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-16 w-full items-center justify-center rounded-md border border-dashed text-xs text-muted-foreground">
            Context menu: clic droit ici
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Voir la boutique</ContextMenuItem>
            <ContextMenuItem variant="destructive">Fermer</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Demo>
      <Demo name="command">
        <Button variant="outline" onClick={() => setSearching(true)}>
          Command
        </Button>
        <CommandDialog open={searching} onOpenChange={setSearching}>
          <Command>
            <CommandInput placeholder="Chercher une page" />
            <CommandList>
              <CommandEmpty>Aucun résultat</CommandEmpty>
              <CommandGroup heading="Pages">
                <CommandItem>
                  Tableau de bord
                  <CommandShortcut>⌘D</CommandShortcut>
                </CommandItem>
                <CommandItem>Boutiques</CommandItem>
                <CommandItem>Historique</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </Demo>
    </>
  );
}
