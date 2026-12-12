const test = require("node:test");
const assert = require("node:assert");
const { app, helloResponse } = require("./server");

test("unit: says whether the secret is loaded", () => {
  assert.strictEqual(helloResponse("abc").secretLoaded, true);
  assert.strictEqual(helloResponse("").secretLoaded, false);
  assert.strictEqual(helloResponse(undefined).secretLoaded, false);
});

test("integration: GET /api/hello never returns the secret", async (t) => {
  process.env.API_SECRET = "test-secret-value";
  const server = app.listen(0); // 0 = any free port
  t.after(() => server.close());
  await new Promise((resolve) => server.once("listening", resolve));

  const response = await fetch(`http://127.0.0.1:${server.address().port}/api/hello`);
  const text = await response.text();

  assert.strictEqual(response.status, 200);
  assert.strictEqual(JSON.parse(text).message, "Hello World from the backend");
  assert.strictEqual(JSON.parse(text).secretLoaded, true);
  assert.ok(!text.includes("test-secret-value"));
});
