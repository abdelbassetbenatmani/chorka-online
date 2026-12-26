import type { Locale } from "@/shared/i18n";
import { ar } from "./content.ar";
import { en, type Content } from "./content.en";
import { fr } from "./content.fr";

export type { Content };

export const CONTENT: Record<Locale, Content> = { ar, fr, en };
