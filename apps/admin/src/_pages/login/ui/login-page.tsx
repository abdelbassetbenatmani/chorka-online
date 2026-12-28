import { AuthHeading, Notice } from "@chorka/auth";
import { Logo } from "@/shared/ui";
import { LoginForm } from "./login-form";

interface Props {
  searchParams: Promise<{ refused?: string }>;
}

export async function LoginPage({ searchParams }: Props) {
  const { refused } = await searchParams;

  return (
    <div className="flex min-h-dvh flex-col bg-muted px-5 pt-6 pb-16 text-sm">
      <Logo />
      <main className="m-auto w-full max-w-md rounded-lg border bg-card p-6 sm:p-8">
        <AuthHeading title="Connexion">
          Réservé à l’équipe de Chorka
        </AuthHeading>
        {refused && (
          <Notice variant="destructive">
            Ce compte n’a pas accès à l’administration. Connectez-vous avec un
            compte administrateur.
          </Notice>
        )}
        <LoginForm />
      </main>
    </div>
  );
}
