import { Mark } from "@chorka/ui/components/mark";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex w-fit items-center gap-2.5">
      <Mark />
      <span className="font-heading font-semibold text-2xl leading-none">
        Chorka
      </span>
    </Link>
  );
}
