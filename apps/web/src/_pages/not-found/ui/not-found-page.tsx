import { AuthHeading } from "@chorka/auth";
import { buttonVariants } from "@chorka/ui/components/button";
import Link from "next/link";
import { Logo } from "@/shared/ui";

/** Alone, it is for the private pages, which already have the menu and the logo. */
export function NotFoundMessage() {
  return (
    <div className="max-w-96">
      <AuthHeading title="Cette page n’existe pas">
        Le lien est peut-être ancien ou mal écrit.
      </AuthHeading>
      <Link href="/" className={buttonVariants()}>
        Retour à l’accueil
      </Link>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <main className="px-5 pt-6 text-sm md:px-10">
      <Logo />
      <div className="mt-16">
        <NotFoundMessage />
      </div>
    </main>
  );
}
