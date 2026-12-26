export const LOCALES = {
  ar: { name: "العربية", dir: "rtl", intl: "ar-DZ" },
  fr: { name: "Français", dir: "ltr", intl: "fr-DZ" },
  en: { name: "English", dir: "ltr", intl: "en-DZ" },
} as const;

export type Locale = keyof typeof LOCALES;

export const LOCALE_CODES = Object.keys(LOCALES) as Locale[];
