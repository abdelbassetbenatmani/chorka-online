"use client";

import { createAuthClient } from "better-auth/react";
import { API_URL } from "./config";

/** Calls Better Auth in the API from the browser. */
export const authClient = createAuthClient({ baseURL: API_URL });
