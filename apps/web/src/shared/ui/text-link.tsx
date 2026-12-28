import Link from "next/link";
import type { ComponentProps } from "react";

export function TextLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      className="font-semibold text-primary underline underline-offset-4 hover:decoration-2"
      {...props}
    />
  );
}
