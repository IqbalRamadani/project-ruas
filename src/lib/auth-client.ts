import { createAuthClient } from "better-auth/react";

// Call sign-in / sign-up from the client: Better Auth's rate limiter
// applies to client requests, not to server-side auth.api calls.
export const authClient = createAuthClient();
