import { Badge } from "@chorka/ui/components/badge";
import { Mark } from "@chorka/ui/components/mark";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex w-fit items-center gap-2.5">
      <Mark />
      <span className="font-heading text-2xl leading-none font-semibold">
        Chorka
      </span>
      <Badge variant="outline">Admin</Badge>
    </Link>
  );
}
