"use client";

import { authClient } from "@chorka/auth";
import { SidebarMenuButton } from "@chorka/ui/components/sidebar";
import { SignOutIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutItem() {
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const label = failed ? "Échec, réessayer" : "Se déconnecter";

  async function logout() {
    const { error } = await authClient
      .signOut()
      .catch(() => ({ error: true }) as const);
    if (error) setFailed(true);
    else router.replace("/login");
  }

  return (
    <SidebarMenuButton
      tooltip={label}
      className="h-10 text-sm [&_svg]:size-4.5"
      onClick={logout}
    >
      <SignOutIcon className="rtl:rotate-180" />
      <span>{label}</span>
    </SidebarMenuButton>
  );
}
