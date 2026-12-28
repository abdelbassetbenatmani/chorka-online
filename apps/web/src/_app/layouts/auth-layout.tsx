import type { ReactNode } from "react";
import { Logo } from "@/shared/ui";
import { StoresRug } from "./stores-rug";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 pt-6 pb-16 md:px-10">
        <Logo />
        <main className="m-auto w-full max-w-96 pt-12 text-sm">{children}</main>
      </div>
      <aside className="flex flex-col items-center justify-center gap-10 bg-ink p-10 text-wool max-lg:hidden">
        <StoresRug />
        <p className="max-w-96 text-center text-lg text-balance">
          Votre argent est réparti sur toutes les boutiques. Vous partagez le
          profit, et aussi la perte.
        </p>
      </aside>
    </div>
  );
}
