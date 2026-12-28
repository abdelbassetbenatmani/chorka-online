"use client";

import {
  authClient,
  AuthForm,
  AuthHeading,
  Notice,
  TextField,
  useAuthForm,
} from "@chorka/auth";
import { useState } from "react";
import { TextLink } from "@/shared/ui";

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const form = useAuthForm(
    (data) =>
      authClient.requestPasswordReset({
        email: String(data.get("email")),
        redirectTo: `${location.origin}/reset-password`,
      }),
    () => setSent(true),
  );

  return (
    <>
      <AuthHeading title="Mot de passe oublié">
        Entrez votre e-mail pour recevoir un lien et choisir un nouveau mot de
        passe.
      </AuthHeading>
      {sent ? (
        // The same answer for every address, so nobody can find out who has an account.
        <Notice variant="success">
          Si un compte existe avec cette adresse, le lien est envoyé.
        </Notice>
      ) : (
        <AuthForm submit="Envoyer le lien" {...form}>
          <TextField
            name="email"
            label="E-mail"
            type="email"
            autoComplete="username"
          />
        </AuthForm>
      )}
      <p className="mt-6">
        <TextLink href="/login">Retour à la connexion</TextLink>
      </p>
    </>
  );
}
