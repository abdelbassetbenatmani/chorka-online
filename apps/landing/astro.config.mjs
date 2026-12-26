import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://chorka.online",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    locales: ["ar", "fr", "en"],
    defaultLocale: "ar",
    routing: { prefixDefaultLocale: true },
  },
  fonts: [
    {
      name: "Kufam",
      cssVariable: "--font-kufam",
      provider: fontProviders.google(),
      weights: [600],
      styles: ["normal"],
      subsets: ["arabic", "latin"],
    },
    {
      // Latin headlines: Kufam's own V, A and W are hard to read.
      name: "Changa",
      cssVariable: "--font-changa",
      provider: fontProviders.google(),
      weights: [600],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      // Its Latin letters are IBM Plex Sans, so one family covers all three languages.
      name: "IBM Plex Sans Arabic",
      cssVariable: "--font-plex",
      provider: fontProviders.google(),
      weights: [400, 600],
      styles: ["normal"],
      subsets: ["arabic", "latin"],
    },
  ],
});
