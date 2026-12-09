// backend/api.test.js
// Run with the server already running:  npm test
// IMPORTANT: restart the server (Ctrl+C, npm run dev) before each run,
// because the rate limiter (5 messages / 15 min) keeps its count in memory.
import test from "node:test";
import assert from "node:assert/strict";

const BASE = process.env.API_URL || "http://localhost:5000";

const post = (body) =>
  fetch(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const valid = {
  name: "Automated Test",
  email: "test@example.com",
  message: "This is an automated test message.",
};

test("GET /api/health returns ok", async () => {
  const res = await fetch(`${BASE}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});

test("unknown route returns 404", async () => {
  const res = await fetch(`${BASE}/api/nope`);
  assert.equal(res.status, 404);
});

test("rejects an empty name", async () => {
  const res = await post({ ...valid, name: "" });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).ok, false);
});

test("rejects an invalid email", async () => {
  const res = await post({ ...valid, email: "not-an-email" });
  assert.equal(res.status, 400);
});

test("rejects a too-short message", async () => {
  const res = await post({ ...valid, message: "hi" });
  assert.equal(res.status, 400);
});

test("honeypot field is accepted silently (bots get ok, nothing is sent)", async () => {
  const res = await post({ ...valid, website: "http://spam.example" });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).ok, true);
});

test("valid message is accepted (saved to MySQL and/or emailed)", async () => {
  const res = await post(valid);
  const data = await res.json();
  assert.equal(res.status, 200, JSON.stringify(data));
  assert.equal(data.ok, true);
});

test("6th request in the window is rate limited", async () => {
  const res = await post(valid);
  assert.equal(res.status, 429);
});