import { LogoutButton } from "@chorka/auth";
import { formatDzd } from "@chorka/core";
import { requireUser } from "@/shared/auth/index.server";
import { Logo } from "@/shared/ui";
import { getPortfolio } from "../api/get-portfolio";

export async function DashboardPage() {
  const user = await requireUser();
  const portfolio = await getPortfolio();

  return (
    <>
      <header>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 md:px-10">
          <div className="me-auto">
            <Logo />
          </div>
          <span className="max-w-48 truncate max-sm:hidden">{user.name}</span>
          <LogoutButton />
        </div>
        <div className="woven-edge" aria-hidden="true" />
      </header>
      <main className="mx-auto max-w-6xl px-5 py-16 md:px-10">
        <h1 className="font-heading font-semibold text-4xl leading-tight md:text-5xl">
          Vous n’avez pas encore investi
        </h1>
        <p className="mt-4 max-w-lg text-lg text-muted-foreground">
          {portfolio && (
            <>
              Votre argent sera réparti sur {portfolio.storeCount} boutiques, à
              partir de {formatDzd(portfolio.minimumInvestment)}.{" "}
            </>
          )}
          Les dépôts ne sont pas encore ouverts.
        </p>
      </main>
    </>
  );
}
