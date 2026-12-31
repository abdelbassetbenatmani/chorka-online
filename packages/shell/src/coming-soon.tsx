import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@chorka/ui/components/empty";
import type { ReactNode } from "react";
import { PageHeading } from "./page-heading";

interface Props {
  title: string;
  icon: ReactNode;
  /** What the page will do. */
  children: ReactNode;
}

export function ComingSoon({ title, icon, children }: Props) {
  return (
    <>
      <PageHeading title={title} />
      <Empty className="min-h-80 flex-none border">
        <EmptyHeader>
          <EmptyMedia
            variant="icon"
            className="size-12 [&_svg:not([class*='size-'])]:size-6"
          >
            {icon}
          </EmptyMedia>
          <EmptyTitle className="text-lg">Bientôt disponible</EmptyTitle>
          <EmptyDescription className="text-sm">{children}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </>
  );
}
