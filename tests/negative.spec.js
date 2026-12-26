import { test, expect } from "../fixtures/apiFixture.js";
import { createBookingPayload } from "../utils/testData.js";

test.describe(
  "Negative & Boundary Cases",
  { tag: ["@negative", "@regression"] },
  () => {
    test("GET /booking/:id - returns 404 for non-existent ID", async ({
      request,
    }) => {
      const res = await request.get("/booking/999999999");
      expect(res.status()).toBe(404);
    });

    test("POST /booking - rejects incomplete payload", async ({ request }) => {
      const res = await request.post("/booking", {
        data: { firstname: "IncompleteOnly" },
      });
      expect([400, 500]).toContain(res.status());
    });

    test("PUT /booking/:id - returns 404 or 405 when updating missing booking", async ({
      request,
      authHeaders,
    }) => {
      const res = await request.put("/booking/999999999", {
        headers: authHeaders,
        data: createBookingPayload(),
      });
      expect([400, 404, 405]).toContain(res.status());
    });

    test("DELETE /booking/:id - returns 404 or 405 when deleting missing booking", async ({
      request,
      authHeaders,
    }) => {
      const res = await request.delete("/booking/999999999", {
        headers: authHeaders,
      });
      expect([400, 404, 405]).toContain(res.status());
    });
  },
);
