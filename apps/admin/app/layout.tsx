import { ThemeScript } from "@chorka/shell";
import type { Metadata } from "next";
import { IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "@/_app/styles/globals.css";

// theme.css of @chorka/ui reads these two variables.
const sans = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-sans" });
const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: { default: "Chorka Admin", template: "%s | Chorka Admin" },
  robots: { index: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${sans.variable} ${heading.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
