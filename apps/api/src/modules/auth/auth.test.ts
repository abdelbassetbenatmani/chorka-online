import "reflect-metadata";
import type { AddressInfo } from "node:net";
import { Controller, Get, Module, type INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AuthModule, Roles } from "@thallesp/nestjs-better-auth";
import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
import { afterAll, beforeAll, expect, test } from "vitest";
import { PortfolioModule } from "../portfolio/portfolio.module.js";
import { authOptions } from "./auth.options.js";

// The real options with a database in memory, so the test needs no network.
const memory: Record<string, { email: string; role: string }[]> = {
  user: [],
  session: [],
  account: [],
  verification: [],
};
let confirmLink = "";
let resetLink = "";
const auth = betterAuth({
  ...authOptions,
  baseURL: "http://localhost:4000",
  secret: "only-for-tests-only-for-tests-only-for-tests",
  database: memoryAdapter(memory),
  emailAndPassword: {
    ...authOptions.emailAndPassword,
    sendResetPassword: async ({ url }) => {
      resetLink = url;
    },
  },
  emailVerification: {
    ...authOptions.emailVerification,
    sendVerificationEmail: async ({ url }) => {
      confirmLink = url;
    },
  },
});

@Controller("example")
class ExampleController {
  @Get("private")
  getPrivate() {
    return { ok: true };
  }

  @Roles(["admin"])
  @Get("admin")
  getAdmin() {
    return { ok: true };
  }
}

@Module({
  imports: [AuthModule.forRoot({ auth }), PortfolioModule],
  controllers: [ExampleController],
})
class TestModule {}

let app: INestApplication;
let url: string;

beforeAll(async () => {
  app = await NestFactory.create(TestModule, {
    bodyParser: false,
    logger: false,
  });
  await app.listen(0);
  url = `http://localhost:${(app.getHttpServer().address() as AddressInfo).port}`;
});

afterAll(() => app.close());

const post = (path: string, body: object) =>
  fetch(`${url}/api/auth${path}`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:3000",
    },
    body: JSON.stringify(body),
  });

const status = async (path: string, cookie = "") =>
  (await fetch(`${url}${path}`, { headers: { cookie } })).status;

// The adapter replaces its arrays, so always read the current one.
const findUser = (email: string) =>
  memory.user?.find((user) => user.email === email);

const investor = { email: "investor@example.com", password: "a-long-password" };

test("without login, only public routes answer", async () => {
  expect(await status("/portfolio")).toBe(200);
  expect(await status("/example/private")).toBe(401);
  expect(await status("/example/admin")).toBe(401);
});

test("nobody can sign up as an admin", async () => {
  const signUp = await post("/sign-up/email", {
    email: "cheater@example.com",
    password: "a-long-password",
    name: "Cheater",
    role: "admin",
  });
  expect(signUp.status).toBe(400);
  expect(findUser("cheater@example.com")).toBeUndefined();
});

test("sign-up does not reveal that an email is already used", async () => {
  const signUp = async () => {
    const response = await post("/sign-up/email", {
      email: "twice@example.com",
      password: "a-long-password",
      name: "Twice",
    });
    return (await response.json()).user.role;
  };
  expect(await signUp()).toBe("user");
  expect(await signUp()).toBe("user");
});

test("confirm, log in, use admin routes only as an admin, reset the password", async () => {
  const signUp = await post("/sign-up/email", {
    ...investor,
    name: "Investor",
  });
  expect(signUp.status).toBe(200);
  expect((await post("/sign-in/email", investor)).status).toBe(403);

  const { pathname, search } = new URL(confirmLink);
  await fetch(`${url}${pathname}${search}`, { redirect: "manual" });

  const login = await post("/sign-in/email", investor);
  expect(login.status).toBe(200);
  const cookie = login.headers
    .getSetCookie()
    .map((value) => value.split(";")[0])
    .join("; ");

  expect(await status("/example/private", cookie)).toBe(200);
  expect(await status("/example/admin", cookie)).toBe(403);

  expect(findUser(investor.email)?.role).toBe("user");
  findUser(investor.email)!.role = "admin";
  expect(await status("/example/admin", cookie)).toBe(200);

  // A password reset logs out every device, and the old password stops working.
  await post("/request-password-reset", {
    email: investor.email,
    redirectTo: "http://localhost:3000/reset-password",
  });
  const token = new URL(resetLink).pathname.split("/").at(-1);
  const reset = { token, newPassword: "another-long-password" };
  expect((await post("/reset-password", reset)).status).toBe(200);
  expect((await post("/reset-password", reset)).status).toBe(400);
  expect(await status("/example/private", cookie)).toBe(401);
  expect((await post("/sign-in/email", investor)).status).toBe(401);
});
