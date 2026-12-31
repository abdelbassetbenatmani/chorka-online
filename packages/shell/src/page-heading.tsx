import type { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode;
}

export function PageHeading({ title, children }: Props) {
  return (
    <div className="space-y-2">
      <h1 className="font-heading text-2xl font-semibold text-balance md:text-3xl">
        {title}
      </h1>
      {children && (
        <p className="max-w-prose text-pretty text-muted-foreground">
          {children}
        </p>
      )}
    </div>
  );
}
