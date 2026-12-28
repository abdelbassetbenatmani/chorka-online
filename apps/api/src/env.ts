import { existsSync } from "node:fs";

// Online, the server sets the variables itself and there is no .env file.
if (existsSync(".env")) process.loadEnvFile();

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is missing. Add it to apps/api/.env`);
  }
  return value;
}

export const env = {
  databaseUrl: required("DATABASE_URL"),
  authSecret: required("BETTER_AUTH_SECRET"),
  authUrl: required("BETTER_AUTH_URL"),
  // Without a key, the links are printed in the terminal.
  resendApiKey: process.env.RESEND_API_KEY,
  emailFrom: process.env.EMAIL_FROM || "Chorka <onboarding@resend.dev>",
};
