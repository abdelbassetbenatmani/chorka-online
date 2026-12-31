"use client";

import { useLayoutEffect } from "react";

// Sent to the browser as text, so it can use nothing from outside itself.
// It listens to "storage" because the browser sends it to the other tabs, and
// ThemeMenu to this one.
function startTheme() {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let theme: string | null = null;
    try {
      theme = localStorage.getItem("theme");
    } catch {}
    const dark = theme === "dark" || (theme !== "light" && system.matches);
    document.documentElement.classList.toggle("dark", dark);
  };
  apply();
  system.addEventListener("change", apply);
  addEventListener("storage", apply);
}

/** Put it in <head>, and suppressHydrationWarning on <html>. */
export function ThemeScript() {
  // After notFound(), Next.js draws the whole page again in the browser, where
  // the script below does not run. Starting twice on other pages is harmless.
  useLayoutEffect(startTheme, []);

  // Runs before the first paint, so a dark page never flashes white.
  return (
    <script
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: `(${startTheme})()` }}
    />
  );
}
