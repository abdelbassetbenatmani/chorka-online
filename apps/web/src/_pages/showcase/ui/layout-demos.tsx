"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@chorka/ui/components/accordion";
import { AspectRatio } from "@chorka/ui/components/aspect-ratio";
import { Button } from "@chorka/ui/components/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@chorka/ui/components/carousel";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@chorka/ui/components/collapsible";
import { DirectionProvider } from "@chorka/ui/components/direction";
import { Input } from "@chorka/ui/components/input";
import { Mark } from "@chorka/ui/components/mark";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@chorka/ui/components/resizable";
import { ScrollArea } from "@chorka/ui/components/scroll-area";
import { Separator } from "@chorka/ui/components/separator";
import { Demo } from "./demo";

export function LayoutDemos() {
  return (
    <>
      <Demo name="accordion, collapsible">
        <Accordion defaultValue={["loss"]} className="w-full">
          <AccordionItem value="loss">
            <AccordionTrigger>
              Que se passe-t-il en cas de perte ?
            </AccordionTrigger>
            <AccordionContent>
              Vous la partagez avec les autres investisseurs.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="withdraw">
            <AccordionTrigger>Quand puis-je retirer ?</AccordionTrigger>
            <AccordionContent>Cela dépend de votre niveau.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Collapsible className="w-full space-y-2">
          <CollapsibleTrigger render={<Button variant="outline" />}>
            Collapsible
          </CollapsibleTrigger>
          <CollapsibleContent className="text-xs">
            Le détail apparaît ici.
          </CollapsibleContent>
        </Collapsible>
      </Demo>
      <Demo name="scroll-area, separator">
        <ScrollArea className="h-40 w-full rounded-md border">
          <ul className="p-3 text-xs">
            {Array.from({ length: 24 }, (_, index) => (
              <li key={index}>
                Boutique {index + 1}
                <Separator className="my-2" />
              </li>
            ))}
          </ul>
        </ScrollArea>
      </Demo>
      <Demo name="carousel">
        <Carousel className="mx-auto w-full max-w-56">
          <CarouselContent>
            {["Basic", "Active", "Premium"].map((level) => (
              <CarouselItem key={level}>
                <div className="flex h-32 items-center justify-center rounded-md bg-muted font-heading text-lg">
                  {level}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Demo>
      <Demo name="resizable">
        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-32 rounded-md border"
        >
          <ResizablePanel defaultSize="35%" className="p-3 text-xs">
            Liste
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="65%" className="p-3 text-xs">
            Détail
          </ResizablePanel>
        </ResizablePanelGroup>
      </Demo>
      <Demo name="aspect-ratio">
        <AspectRatio
          ratio={16 / 9}
          className="flex w-full items-center justify-center rounded-md bg-muted"
        >
          <Mark />
        </AspectRatio>
      </Demo>
      <Demo name="direction (Arabic, right to left)">
        <DirectionProvider direction="rtl">
          <div dir="rtl" lang="ar" className="w-full space-y-3 text-sm">
            <p>استثمر ابتداء من 10,000 دج</p>
            <Input
              aria-label="البريد الإلكتروني"
              placeholder="البريد الإلكتروني"
            />
            <Button>تسجيل الدخول</Button>
          </div>
        </DirectionProvider>
      </Demo>
    </>
  );
}
