import { formatDzd } from "@chorka/core";
import { Button } from "@chorka/ui/button";
import { getPortfolio } from "../api/get-portfolio";

export async function DashboardPage() {
  const portfolio = await getPortfolio();

  return (
    <main className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">Investor dashboard</h1>
      {portfolio ? (
        <p>
          {portfolio.storeCount} stores, from{" "}
          {formatDzd(portfolio.minimumInvestment)}
        </p>
      ) : (
        <p role="alert">The API is not reachable. Start it with pnpm dev.</p>
      )}
      <Button>Invest</Button>
    </main>
  );
}
