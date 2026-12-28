"use client";

import {
  authClient,
  AuthForm,
  PasswordField,
  TextField,
  useAuthForm,
} from "@chorka/auth";
import { useRouter } from "next/navigation";
import { TextLink } from "@/shared/ui";

export function LoginForm() {
  const router = useRouter();
  const form = useAuthForm(
    (data) =>
      authClient.signIn.email({
        email: String(data.get("email")),
        password: String(data.get("password")),
      }),
    () => router.replace("/"),
  );

  return (
    <AuthForm submit="Se connecter" {...form}>
      <TextField
        name="email"
        label="E-mail"
        type="email"
        autoComplete="username"
      />
      <PasswordField label="Mot de passe" />
      <p>
        <TextLink href="/forgot-password">Mot de passe oublié ?</TextLink>
      </p>
    </AuthForm>
  );
}
