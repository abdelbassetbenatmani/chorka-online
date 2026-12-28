"use client";

import { Toaster } from "@chorka/ui/components/toast";
import { TooltipProvider } from "@chorka/ui/components/tooltip";
import type { ReactNode } from "react";

export function ShowcaseProviders({ children }: { children: ReactNode }) {
  return (
    <Toaster>
      <TooltipProvider>{children}</TooltipProvider>
    </Toaster>
  );
}
