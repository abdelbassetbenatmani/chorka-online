import { Logger } from "@nestjs/common";
import { afterEach, expect, test, vi } from "vitest";

const env = vi.hoisted(() => ({ resendApiKey: "re_test", emailFrom: "" }));
vi.mock("../../env.js", () => ({ env }));

const { sendLinkEmail } = await import("./auth.email.js");

const email = {
  to: "investor@example.com",
  subject: "Subject",
  text: "Text",
  button: "Button",
  link: "http://localhost:4000/secret-link?a=1&b=2",
};

afterEach(() => vi.restoreAllMocks());

function spy(response: Response) {
  return {
    fetch: vi.spyOn(globalThis, "fetch").mockResolvedValue(response),
    log: vi.spyOn(Logger.prototype, "log").mockReturnValue(),
    error: vi.spyOn(Logger.prototype, "error").mockReturnValue(),
  };
}

test("with our own domain, the link is sent but never printed", async () => {
  env.emailFrom = "Chorka <no-reply@example.com>";
  const { fetch, log, error } = spy(new Response("refused", { status: 403 }));

  sendLinkEmail(email);

  const body = JSON.parse(String(fetch.mock.calls[0]?.[1]?.body));
  expect(body).toMatchObject({ from: env.emailFrom, to: [email.to] });
  expect(body.html).toContain(`href="${email.link}"`);
  expect(body.text).toContain(email.link);
  // A refused email is reported, and does not break the sign-up.
  await vi.waitFor(() => expect(error).toHaveBeenCalledOnce());
  expect(String(error.mock.calls[0])).not.toContain("secret-link");
  expect(log).not.toHaveBeenCalled();
});

test("with the test sender, the link is also printed", () => {
  env.emailFrom = "Chorka <onboarding@resend.dev>";
  const { fetch, log } = spy(new Response("{}"));

  sendLinkEmail(email);

  expect(fetch).toHaveBeenCalledOnce();
  expect(String(log.mock.calls[0])).toContain(email.link);
});
