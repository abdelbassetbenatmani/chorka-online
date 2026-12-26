import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/_app/styles/globals.css";

export const metadata: Metadata = { title: "Chorka Admin" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
