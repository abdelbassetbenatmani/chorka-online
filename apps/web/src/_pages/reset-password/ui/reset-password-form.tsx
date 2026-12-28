"use client";

import { authClient, AuthForm, PasswordField, useAuthForm } from "@chorka/auth";
import { useRouter } from "next/navigation";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const form = useAuthForm(
    (data) =>
      authClient.resetPassword({
        token,
        newPassword: String(data.get("password")),
      }),
    () => router.replace("/login?reset=1"),
  );

  return (
    <AuthForm submit="Changer le mot de passe" {...form}>
      <PasswordField label="Nouveau mot de passe" isNew />
    </AuthForm>
  );
}
