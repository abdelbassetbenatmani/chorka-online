import type { BetterAuthOptions } from "better-auth";
import { admin } from "better-auth/plugins";

// shortcut: fixed local URLs, move them to environment variables before deploying
export const WEB_URL = "http://localhost:3000";
const ADMIN_URL = "http://localhost:3001";

/** Everything except the database, the secrets and the emails, so tests can reuse it. */
export const authOptions = {
  trustedOrigins: [WEB_URL, ADMIN_URL],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    // Changing a stolen password must also log the thief out.
    revokeSessionsOnPasswordReset: true,
    // Signing up with a used email gets this made-up answer. It must look like
    // a real one, or anyone could find out who has an account.
    customSyntheticUser: ({ coreFields, additionalFields, id }) => ({
      ...coreFields,
      role: "user",
      banned: false,
      banReason: null,
      banExpires: null,
      ...additionalFields,
      id,
    }),
  },
  emailVerification: {
    // Someone whose link expired gets a new one by logging in.
    sendOnSignIn: true,
  },
  // Adds user.role ("user" or "admin") and blocking an account.
  plugins: [admin()],
} satisfies BetterAuthOptions;
