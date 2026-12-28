import { LogoutButton } from "@chorka/auth";
import { formatDzd, INVESTOR_LEVELS } from "@chorka/core";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@chorka/ui/components/table";
import { requireAdmin } from "@/shared/auth/index.server";
import { Logo } from "@/shared/ui";

export async function LevelsPage() {
  const user = await requireAdmin();

  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 text-sm md:px-10">
          <div className="me-auto">
            <Logo />
          </div>
          <span className="max-w-48 truncate max-sm:hidden">{user.name}</span>
          <LogoutButton />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-12 md:px-10">
        <h1 className="font-heading text-3xl font-semibold">
          Niveaux des investisseurs
        </h1>
        <Table className="mt-6 max-w-lg">
          <TableHeader>
            <TableRow>
              <TableHead>Niveau</TableHead>
              <TableHead className="text-end">À partir de</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {INVESTOR_LEVELS.map((level) => (
              <TableRow key={level.name}>
                <TableCell className="capitalize">{level.name}</TableCell>
                <TableCell className="text-end tabular-nums">
                  {formatDzd(level.minimum)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
    </>
  );
}
