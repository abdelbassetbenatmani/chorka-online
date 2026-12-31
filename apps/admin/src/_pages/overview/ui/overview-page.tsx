import { formatDzd, INVESTOR_LEVELS } from "@chorka/core";
import { PageHeading } from "@chorka/shell";
import { Stat, StatList } from "@chorka/ui/components/stat";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@chorka/ui/components/table";
import { requireAdmin } from "@/shared/auth/index.server";

export async function OverviewPage() {
  await requireAdmin();

  return (
    <>
      <PageHeading title="Vue d’ensemble">
        Les chiffres apparaîtront ici avec les premiers dépôts.
      </PageHeading>
      {/* shortcut: no numbers yet, read GET /admin/overview when deposits exist */}
      <StatList>
        <Stat label="Total investi" value="–" />
        <Stat label="Investisseurs" value="–" />
        <Stat label="Dépôts à vérifier" value="–" />
        <Stat label="Retraits à traiter" value="–" />
      </StatList>
      <section className="space-y-3">
        <h2 className="font-heading text-lg font-semibold">
          Niveaux des investisseurs
        </h2>
        <div className="max-w-lg rounded-lg border bg-card px-3">
          <Table className="text-sm">
            <TableHeader>
              <TableRow>
                <TableHead>Niveau</TableHead>
                <TableHead className="text-end">À partir de</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {INVESTOR_LEVELS.map((level) => (
                <TableRow key={level.name}>
                  <TableCell>{level.name}</TableCell>
                  <TableCell className="text-end tabular-nums">
                    {formatDzd(level.minimum)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </>
  );
}
