import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { database } from "../../database/database.js";
import { env } from "../../env.js";
import { sendLinkEmail } from "./auth.email.js";
import { authOptions, WEB_URL } from "./auth.options.js";
import * as schema from "./auth.schema.js";

export const auth = betterAuth({
  ...authOptions,
  baseURL: env.authUrl,
  secret: env.authSecret,
  database: drizzleAdapter(database, {
    provider: "pg",
    schema,
    transaction: true,
  }),
  emailAndPassword: {
    ...authOptions.emailAndPassword,
    sendResetPassword: async ({ user, url }) =>
      sendLinkEmail({
        to: user.email,
        subject: "Votre nouveau mot de passe",
        text: "Cliquez sur le bouton pour choisir un nouveau mot de passe.",
        button: "Choisir un mot de passe",
        link: url,
      }),
  },
  emailVerification: {
    ...authOptions.emailVerification,
    sendVerificationEmail: async ({ user, url }) => {
      // Without this, the link would open the API after confirming.
      const link = new URL(url);
      link.searchParams.set("callbackURL", `${WEB_URL}/login?confirmed=1`);
      sendLinkEmail({
        to: user.email,
        subject: "Confirmez votre e-mail",
        text: "Bienvenue sur Chorka. Cliquez sur le bouton pour confirmer votre adresse e-mail.",
        button: "Confirmer mon e-mail",
        link: link.href,
      });
    },
  },
});
