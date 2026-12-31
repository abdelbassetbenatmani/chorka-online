"use client";

import { Button } from "@chorka/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@chorka/ui/components/dropdown-menu";
import { DesktopIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useState } from "react";

const THEMES = [
  { value: "light", label: "Clair", Icon: SunIcon },
  { value: "dark", label: "Sombre", Icon: MoonIcon },
  { value: "system", label: "Comme l’appareil", Icon: DesktopIcon },
];

export function ThemeMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label="Thème" />}
      >
        <SunIcon className="size-5 dark:hidden" />
        <MoonIcon className="hidden size-5 dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-48">
        <ThemeOptions />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Exists only while the menu is open, so never on the server: localStorage is safe. */
function ThemeOptions() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ?? "system",
  );

  function change(value: string) {
    setTheme(value);
    localStorage.setItem("theme", value);
    // ThemeScript applies it.
    dispatchEvent(new Event("storage"));
  }

  return (
    <DropdownMenuRadioGroup value={theme} onValueChange={change}>
      {THEMES.map(({ value, label, Icon }) => (
        <DropdownMenuRadioItem
          key={value}
          value={value}
          className="min-h-10 text-sm"
        >
          <Icon className="size-4.5" />
          {label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );
}
