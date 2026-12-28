"use client";

import { Button } from "@chorka/ui/components/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@chorka/ui/components/button-group";
import { Toggle } from "@chorka/ui/components/toggle";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@chorka/ui/components/toggle-group";
import {
  ArrowRightIcon,
  BellIcon,
  CaretDownIcon,
  PlusIcon,
} from "@phosphor-icons/react";
import { Demo } from "./demo";

export function ActionDemos() {
  return (
    <>
      <Demo name="button / variants">
        <Button>Investir</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Refuser</Button>
        <Button variant="link">Link</Button>
        <Button disabled>Disabled</Button>
      </Demo>
      <Demo name="button / sizes">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button>
          Suivant
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button size="icon" variant="outline" aria-label="Ajouter">
          <PlusIcon />
        </Button>
      </Demo>
      <Demo name="button-group">
        <ButtonGroup>
          <Button variant="outline">Jour</Button>
          <Button variant="outline">Semaine</Button>
          <Button variant="outline">Mois</Button>
        </ButtonGroup>
        <ButtonGroup>
          <Button variant="secondary">Exporter</Button>
          <ButtonGroupSeparator />
          <Button variant="secondary" size="icon" aria-label="Autres formats">
            <CaretDownIcon />
          </Button>
        </ButtonGroup>
      </Demo>
      <Demo name="toggle, toggle-group">
        <Toggle variant="outline" defaultPressed>
          <BellIcon />
          Alertes
        </Toggle>
        <ToggleGroup variant="outline" defaultValue={["month"]}>
          <ToggleGroupItem value="week">Semaine</ToggleGroupItem>
          <ToggleGroupItem value="month">Mois</ToggleGroupItem>
          <ToggleGroupItem value="year">Année</ToggleGroupItem>
        </ToggleGroup>
      </Demo>
    </>
  );
}
