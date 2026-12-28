import { AuthHeading, Notice } from "@chorka/auth";
import { TextLink } from "@/shared/ui";
import { ResetPasswordForm } from "./reset-password-form";

interface Props {
  searchParams: Promise<{ token?: string }>;
}

export async function ResetPasswordPage({ searchParams }: Props) {
  // An expired link comes back without a token.
  const { token } = await searchParams;

  return (
    <>
      <AuthHeading title="Nouveau mot de passe" />
      {token ? (
        <ResetPasswordForm token={token} />
      ) : (
        <>
          <Notice variant="destructive">
            Ce lien a expiré ou a déjà été utilisé.
          </Notice>
          <TextLink href="/forgot-password">Demander un nouveau lien</TextLink>
        </>
      )}
    </>
  );
}
