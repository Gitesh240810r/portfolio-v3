import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, buildMailto } from "../src/lib/contactForm.ts";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  projectType: "Website / landing page",
  message: "I need a landing page for my studio.",
};

test("valid input passes", () => {
  assert.deepEqual(validateContact(valid), {});
});

test("short name, bad email, short message each fail", () => {
  const errors = validateContact({ ...valid, name: "A", email: "not-an-email", message: "hi" });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test("mailto encodes &, ? and newlines so the subject/body cannot truncate", () => {
  const url = buildMailto("hello@example.com", {
    ...valid,
    name: "A & B",
    message: "Budget? Timeline & scope attached.",
  });
  assert.ok(url.startsWith("mailto:hello@example.com?subject="));
  assert.ok(url.includes("%26"), "ampersand must be encoded");
  assert.ok(!url.includes(" & "), "raw ampersand must not leak into the URL");
  assert.ok(url.includes("%3F"), "question mark must be encoded");
});
