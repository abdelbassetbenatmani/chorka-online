"use client";

import {
  authClient,
  AuthForm,
  AuthHeading,
  Notice,
  PasswordField,
  TextField,
  useAuthForm,
} from "@chorka/auth";
import { useState } from "react";
import { TextLink } from "@/shared/ui";

export function SignupPage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const form = useAuthForm(
    (data) =>
      authClient.signUp.email({
        name: String(data.get("name")),
        email: String(data.get("email")),
        password: String(data.get("password")),
      }),
    (data) => setSentTo(String(data.get("email"))),
  );

  if (sentTo) {
    return (
      <>
        <AuthHeading title="Confirmez votre e-mail" />
        <Notice variant="success">
          Nous avons envoyé un lien à <strong>{sentTo}</strong>. Ouvrez-le dans
          l’heure pour activer votre compte.
        </Notice>
        <TextLink href="/login">Aller à la connexion</TextLink>
      </>
    );
  }

  return (
    <>
      <AuthHeading title="Créer un compte">
        Déjà inscrit ? <TextLink href="/login">Se connecter</TextLink>
      </AuthHeading>
      <AuthForm submit="Créer mon compte" {...form}>
        <TextField name="name" label="Nom complet" autoComplete="name" />
        <TextField
          name="email"
          label="E-mail"
          type="email"
          autoComplete="username"
        />
        <PasswordField label="Mot de passe" isNew />
      </AuthForm>
    </>
  );
}
