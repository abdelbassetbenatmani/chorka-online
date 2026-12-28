import { Logger } from "@nestjs/common";
import { env } from "../../env.js";

interface LinkEmail {
  to: string;
  subject: string;
  text: string;
  button: string;
  link: string;
}

const logger = new Logger("Email");

/**
 * Sends one email with one button. It does not wait for the result: a slower
 * answer, or an error, would reveal who has an account.
 */
export function sendLinkEmail(email: LinkEmail): void {
  // Without our own domain, Resend only writes to the owner of the account, so
  // print the link too. With a domain, links must stay out of the logs.
  if (!env.resendApiKey || env.emailFrom.includes("@resend.dev")) {
    logger.log(`${email.subject}, ${email.to}: ${email.link}`);
  }
  if (!env.resendApiKey) return;

  // shortcut: one try only, add a retry when a lost email becomes a real problem
  deliver(email).catch((error) => logger.error(`Email not sent. ${error}`));
}

async function deliver({ to, subject, text, button, link }: LinkEmail) {
  const footer =
    "Ce lien expire dans une heure. Si vous n’avez rien demandé, ignorez cet e-mail.";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.resendApiKey}`,
      "content-type": "application/json",
      "user-agent": "api/1.0", // Resend may refuse a request without one
    },
    // Never put the user's name here: anyone can sign up with a fake message as
    // a name and someone else's email.
    body: JSON.stringify({
      from: env.emailFrom,
      to: [to],
      subject,
      text: `${text}\n\n${link}\n\n${footer}`,
      html: `<!doctype html>
<html lang="fr">
  <body style="margin:0;padding:32px 16px;background:#f3f1ee;font-family:Arial,sans-serif;color:#1c1613">
    <div style="max-width:448px;margin:0 auto;padding:32px;background:#ffffff;border-radius:8px">
      <p style="margin:0 0 24px;font-size:20px;font-weight:bold">Chorka</p>
      <p style="margin:0 0 24px;font-size:16px;line-height:24px">${text}</p>
      <a href="${link}" style="display:inline-block;padding:12px 20px;background:#2f3e8f;border-radius:6px;color:#ffffff;font-size:16px;text-decoration:none">${button}</a>
      <p style="margin:24px 0 0;font-size:14px;line-height:20px;color:#57504b">${footer}</p>
    </div>
  </body>
</html>`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
  }
}
