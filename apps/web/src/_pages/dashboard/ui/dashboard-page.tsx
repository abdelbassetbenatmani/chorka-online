import { formatDzd } from "@chorka/core";
import { PageHeading } from "@chorka/shell";
import { Stat, StatList } from "@chorka/ui/components/stat";
import { requireUser } from "@/shared/auth/index.server";
import { StoresRug } from "@/shared/ui";
import { getPortfolio } from "../api/get-portfolio";

export async function DashboardPage() {
  await requireUser();
  const portfolio = await getPortfolio();

  return (
    <>
      <PageHeading title="Tableau de bord" />
      {/* shortcut: true for everyone while nobody can invest, read the API when deposits open */}
      <StatList>
        <Stat label="Investi" value={formatDzd(0)} />
        <Stat label="Solde" value={formatDzd(0)} />
        <Stat label="Résultat du mois" value="–" hint="Aucun mois publié" />
        <Stat
          label="Niveau"
          value="–"
          hint={
            portfolio &&
            `Basic à partir de ${formatDzd(portfolio.minimumInvestment)}`
          }
        />
      </StatList>
      <section className="@container overflow-hidden rounded-lg border bg-ink text-wool">
        <div className="grid items-center gap-8 p-6 @3xl:grid-cols-2 @3xl:p-10">
          <div className="space-y-3">
            <h2 className="font-heading text-xl font-semibold text-balance md:text-2xl">
              Vous n’avez pas encore investi
            </h2>
            <p className="max-w-prose text-pretty text-wool/80">
              {portfolio &&
                `Votre argent sera réparti sur ${portfolio.storeCount} boutiques. `}
              Chaque losange est une boutique : son cœur prend la couleur du
              safran quand votre argent y travaille.
            </p>
            <p className="text-wool/80">
              Les dépôts ne sont pas encore ouverts.
            </p>
          </div>
          <StoresRug columns={8} rows={3} invested={false} className="w-full" />
        </div>
      </section>
    </>
  );
}
