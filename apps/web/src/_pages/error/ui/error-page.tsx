"use client";

import { AuthHeading } from "@chorka/auth";
import { Button } from "@chorka/ui/components/button";
import { Logo } from "@/shared/ui";

export function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="px-5 pt-6 md:px-10">
      <Logo />
      <div className="mt-16 max-w-96">
        <AuthHeading title="Le service ne répond pas">
          Votre compte n’est pas touché. Réessayez dans un instant.
        </AuthHeading>
        <Button onClick={retry}>Réessayer</Button>
      </div>
    </main>
  );
}
