import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

// Set before the app loads its settings, so that a test can never reach a real database.
process.env.MONGO_URL = "mongodb://127.0.0.1:1/test";
process.env.REDIS_URL = "redis://127.0.0.1:1";
process.env.REDIS_REQUIRED = "false";
process.env.OPENAI_API_KEY = "";
process.env.CLIENT_IP_HEADER = "";

let base = "";
let close = () => {};
before(async () => {
  const { default: app } = await import("../src/app");
  const server = app.listen(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  close = () => server.close();
});
after(() => close());

const post = (path: string, body: unknown, headers = {}) =>
  fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

test("status codes", async () => {
  assert.equal((await fetch(`${base}/health`)).status, 200);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
  assert.equal((await post("/api/tools/nope", {})).status, 404);
  assert.equal((await post("/api/tools/unit-converter", {})).status, 400);
  assert.equal((await post("/api/tools/ssl-checker", "{broken")).status, 400);
  assert.equal((await post("/api/tools/ssl-checker", { host: 5 })).status, 400);
});

test("posts cannot be written over HTTP", async () => {
  assert.equal((await post("/api/blogs", { slug: "a", title: "a", content: "a" }, { Authorization: "Bearer x" })).status, 404);
  assert.equal((await fetch(`${base}/api/blogs/a`, { method: "DELETE" })).status, 404);
  assert.equal((await fetch(`${base}/api/blogs/a`, { method: "PUT" })).status, 404);
});

test("uploads are checked by content", async () => {
  const file = (mime: string) => `data:${mime};base64,${Buffer.from("<script>hello</script>").toString("base64")}`;
  const pdf = await post("/api/tools/pdf-compressor", { pdfData: file("application/pdf") });
  assert.equal(pdf.status, 422);
  assert.match((await pdf.json()).message, /not a valid PDF/);
  assert.equal((await post("/api/tools/word-to-pdf-converter", { wordData: file("application/msword") })).status, 422);
});

test("a client cannot reset its rate limit with a header", async () => {
  const remaining = async (headers: Record<string, string>) => Number((await fetch(`${base}/nope`, { headers })).headers.get("ratelimit-remaining"));
  const first = await remaining({});
  assert.equal(await remaining({ "cf-connecting-ip": "203.0.113.9" }), first - 1);
  assert.equal(await remaining({ "x-real-ip": "203.0.113.8" }), first - 2);
});

test("a header named in the settings is trusted", async () => {
  const { clientIp } = await import("../src/utils/clientIp");
  process.env.CLIENT_IP_HEADER = "x-forwarded-for";
  assert.equal(clientIp({ headers: { "x-forwarded-for": "203.0.113.7, 10.0.0.1" }, ip: "10.0.0.1" } as never), "203.0.113.7");
  process.env.CLIENT_IP_HEADER = "";
  assert.equal(clientIp({ headers: { "x-forwarded-for": "203.0.113.7" }, ip: "::ffff:192.0.2.1" } as never), "192.0.2.1");
});
