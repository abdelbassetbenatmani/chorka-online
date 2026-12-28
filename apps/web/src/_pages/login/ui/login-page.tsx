import { AuthHeading, Notice } from "@chorka/auth";
import { TextLink } from "@/shared/ui";
import { LoginForm } from "./login-form";

interface Props {
  searchParams: Promise<{ confirmed?: string; error?: string; reset?: string }>;
}

export async function LoginPage({ searchParams }: Props) {
  // The confirmation link comes back here with "confirmed", plus "error" when it failed.
  const { confirmed, error, reset } = await searchParams;

  return (
    <>
      <AuthHeading title="Connexion">
        Pas encore de compte ?{" "}
        <TextLink href="/signup">Créer un compte</TextLink>
      </AuthHeading>
      {error ? (
        <Notice variant="destructive">
          Ce lien de confirmation a expiré ou n’est pas valide. Connectez-vous
          pour en recevoir un nouveau.
        </Notice>
      ) : confirmed ? (
        <Notice variant="success">
          Votre e-mail est confirmé. Vous pouvez vous connecter.
        </Notice>
      ) : reset ? (
        <Notice variant="success">
          Votre mot de passe est changé. Connectez-vous avec le nouveau.
        </Notice>
      ) : null}
      <LoginForm />
    </>
  );
}
