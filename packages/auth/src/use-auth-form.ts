"use client";

import { useState, type FormEvent } from "react";

type Result = { error: { code?: string; status?: number } | null };

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "E-mail ou mot de passe incorrect.",
  EMAIL_NOT_VERIFIED:
    "Confirmez d’abord votre e-mail. Nous venons de vous envoyer un nouveau lien.",
  BANNED_USER: "Ce compte est bloqué.",
  INVALID_EMAIL: "Cette adresse e-mail n’est pas valide.",
  PASSWORD_TOO_SHORT: "Le mot de passe doit avoir au moins 8 caractères.",
  PASSWORD_TOO_LONG: "Le mot de passe est trop long.",
  INVALID_TOKEN: "Ce lien a expiré ou a déjà été utilisé.",
};

function toMessage({ code, status }: NonNullable<Result["error"]>) {
  if (status === 429) return "Trop d’essais. Attendez un peu et réessayez.";
  return (
    MESSAGES[code ?? ""] ?? "Le service ne répond pas. Réessayez plus tard."
  );
}

/** Sends a form to Better Auth and keeps its state. */
export function useAuthForm(
  send: (form: FormData) => Promise<Result>,
  onSuccess: (form: FormData) => void,
) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError(null);
    setPending(true);
    // The request throws when the API cannot be reached.
    const result = await send(form).catch(() => ({ error: {} }));
    setPending(false);
    if (result.error) setError(toMessage(result.error));
    else onSuccess(form);
  }

  return { error, pending, onSubmit };
}
