import { AppShell } from "@chorka/shell";
import type { ReactNode } from "react";
import { requireAdmin } from "@/shared/auth/index.server";
import { NAVIGATION } from "@/shared/config";
import { Logo } from "@/shared/ui";

export async function AppLayout({ children }: { children: ReactNode }) {
  const { name, email } = await requireAdmin();

  return (
    <AppShell logo={<Logo />} navigation={NAVIGATION} user={{ name, email }}>
      {children}
    </AppShell>
  );
}
