import assert from "node:assert/strict";
import { test } from "node:test";
import { isAdmin } from "./roles";

test("isAdmin accepts only the exact admin role", () => {
  assert.equal(isAdmin({ role: "admin" }), true);
  assert.equal(isAdmin({ role: "user,admin" }), true);
  assert.equal(isAdmin({ role: "user, admin" }), true);
});

test("isAdmin rejects everything else", () => {
  assert.equal(isAdmin(null), false);
  assert.equal(isAdmin(undefined), false);
  assert.equal(isAdmin({}), false);
  assert.equal(isAdmin({ role: null }), false);
  assert.equal(isAdmin({ role: "user" }), false);
  assert.equal(isAdmin({ role: "administrator" }), false);
  assert.equal(isAdmin({ role: "superadmin" }), false);
});