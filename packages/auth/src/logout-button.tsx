"use client";

import { Button } from "@chorka/ui/components/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "./auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [failed, setFailed] = useState(false);

  async function logout() {
    const { error } = await authClient
      .signOut()
      .catch(() => ({ error: true }) as const);
    if (error) setFailed(true);
    else router.replace("/login");
  }

  return (
    <Button variant="outline" onClick={logout}>
      {failed ? "Échec, réessayer" : "Se déconnecter"}
    </Button>
  );
}
