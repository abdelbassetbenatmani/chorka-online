import type { ComponentProps, ReactNode } from "react";

/** Key numbers side by side. They wrap when the page, not the screen, is narrow. */
export function StatList({ children }: ComponentProps<"dl">) {
  return (
    <div className="@container">
      <dl className="grid gap-px overflow-hidden rounded-lg border bg-border @md:grid-cols-2 @4xl:grid-cols-4">
        {children}
      </dl>
    </div>
  );
}

interface StatProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
}

export function Stat({ label, value, hint }: StatProps) {
  return (
    <div className="grid grid-cols-[1fr_auto] content-start items-baseline gap-x-4 gap-y-1 bg-card p-4 @md:grid-cols-1 @md:p-5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-heading text-xl font-semibold tabular-nums @md:text-2xl">
        {value}
      </dd>
      {hint && (
        <dd className="col-span-full text-sm text-muted-foreground">{hint}</dd>
      )}
    </div>
  );
}
