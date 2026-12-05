import assert from "node:assert/strict";
import { test } from "node:test";
import { authErrorKey } from "./auth-errors";

test("authErrorKey maps known errors", () => {
  assert.equal(authErrorKey({ status: 429 }), "tooMany");
  assert.equal(authErrorKey({ status: 429, code: "ANYTHING" }), "tooMany");
  assert.equal(authErrorKey({ code: "BANNED_USER" }), "banned");
  assert.equal(authErrorKey({ code: "USER_ALREADY_EXISTS" }), "exists");
  assert.equal(authErrorKey({ code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" }), "exists");
  assert.equal(authErrorKey({ code: "INVALID_EMAIL_OR_PASSWORD" }), "invalid");
  assert.equal(authErrorKey({ code: "PASSWORD_TOO_SHORT" }), "passwordLength");
});

test("authErrorKey falls back to generic", () => {
  assert.equal(authErrorKey({}), "generic");
  assert.equal(authErrorKey({ status: 500, code: "SOMETHING_ELSE" }), "generic");
});
