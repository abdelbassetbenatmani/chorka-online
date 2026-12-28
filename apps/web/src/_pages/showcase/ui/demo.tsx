import type { ReactNode } from "react";

interface Props {
  name: string;
  /** Takes the full row, for components that need the space. */
  wide?: boolean;
  children: ReactNode;
}

export function Demo({ name, wide = false, children }: Props) {
  return (
    <section
      className={`flex min-w-0 flex-col gap-3 ${wide ? "lg:col-span-2" : ""}`}
    >
      <h3 className="font-mono text-xs text-muted-foreground">{name}</h3>
      <div className="flex flex-1 flex-wrap content-start items-center gap-3 rounded-lg border p-5">
        {children}
      </div>
    </section>
  );
}
