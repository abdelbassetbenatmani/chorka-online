"use client";

import { AuthHeading } from "@chorka/auth";
import { Button } from "@chorka/ui/components/button";
import { Logo } from "@/shared/ui";

export function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="px-5 pt-6 text-sm md:px-10">
      <Logo />
      <div className="mt-16 max-w-96">
        <AuthHeading title="Le service ne répond pas">
          Vérifiez que l’API est lancée, puis réessayez.
        </AuthHeading>
        <Button onClick={retry}>Réessayer</Button>
      </div>
    </main>
  );
}
