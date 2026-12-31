import { ComingSoon } from "@chorka/shell";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/shared/auth/index.server";
import { NAVIGATION } from "@/shared/config";

interface Props {
  params: Promise<{ section: string }>;
}

async function findSection({ params }: Props) {
  const { section } = await params;
  return NAVIGATION.find(({ href }) => href === `/${section}`);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await findSection(props))?.label };
}

/** One route for every page that is not built yet. A real route replaces it. */
export async function ComingSoonPage(props: Props) {
  await requireAdmin();
  const section = await findSection(props);
  if (!section) notFound();

  return (
    <ComingSoon title={section.label} icon={section.icon}>
      {section.soon}
    </ComingSoon>
  );
}
