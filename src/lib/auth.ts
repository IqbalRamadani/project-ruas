import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { db } from "@/db";
import * as authSchema from "../db/auth-schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
  // No email verification and no email provider: registering is enough.
  // Never gate features on user.emailVerified; the email is only a login id.
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  rateLimit: {
    enabled: true, // off by default in development
    storage: "database", // memory storage does not work on serverless
    customRules: {
      // Campus users may share one IP, so keep this generous. Tune later.
      "/sign-up/email": { window: 3600, max: 20 },
    },
  },
  plugins: [admin(), nextCookies()], // nextCookies() must stay last
});
