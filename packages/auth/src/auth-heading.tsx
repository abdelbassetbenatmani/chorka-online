import type { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode;
}

export function AuthHeading({ title, children }: Props) {
  return (
    <div className="mb-6 space-y-2">
      <h1 className="font-heading font-semibold text-2xl leading-tight text-balance">
        {title}
      </h1>
      {children && <p className="text-muted-foreground">{children}</p>}
    </div>
  );
}
