"use client";

import {
  authClient,
  AuthForm,
  PasswordField,
  TextField,
  useAuthForm,
} from "@chorka/auth";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const form = useAuthForm(
    (data) =>
      authClient.signIn.email({
        email: String(data.get("email")),
        password: String(data.get("password")),
      }),
    // The home page checks the role and sends an investor back here.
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
    </AuthForm>
  );
}
