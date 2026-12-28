import { cookies } from "next/headers";
import { cache } from "react";
import type { authClient } from "./auth-client";
import { API_URL } from "./config";

type Session = typeof authClient.$Infer.Session;
type User = Session["user"] & { role?: string | null };

/** The logged-in user, or null. It throws when the API does not answer. */
export const getUser = cache(async (): Promise<User | null> => {
  // A server page cannot renew the browser's cookie, so do not renew the session either.
  const response = await fetch(
    `${API_URL}/api/auth/get-session?disableRefresh=true`,
    { headers: { cookie: (await cookies()).toString() }, cache: "no-store" },
  );
  if (!response.ok) throw new Error(`Session check failed: ${response.status}`);
  const session: (Session & { user: User }) | null = await response.json();
  return session?.user ?? null;
});
