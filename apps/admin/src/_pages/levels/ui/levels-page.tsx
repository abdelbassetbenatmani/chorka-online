import { formatDzd, INVESTOR_LEVELS } from "@chorka/core";
import { Button } from "@chorka/ui/button";

export function LevelsPage() {
  return (
    <main className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">Admin: investor levels</h1>
      <ul className="list-disc ps-5">
        {INVESTOR_LEVELS.map((level) => (
          <li key={level.name}>
            {level.name}: from {formatDzd(level.minimum)}
          </li>
        ))}
      </ul>
      <Button>Close month</Button>
    </main>
  );
}
