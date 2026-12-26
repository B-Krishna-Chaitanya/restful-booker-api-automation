import { test, expect } from "../fixtures/apiFixture.js";

test.describe("Health Check", { tag: ["@smoke", "@regression"] }, () => {
  test("GET /ping - API is reachable", async ({ request }) => {
    const startTime = Date.now();
    const res = await request.get("/ping");
    const endTime = Date.now();
    const durationMs = endTime - startTime;
    expect([200, 201]).toContain(res.status());
    //validate response time
    expect(durationMs, `Response took ${durationMs}ms`).toBeLessThan(6000);
  });
});
