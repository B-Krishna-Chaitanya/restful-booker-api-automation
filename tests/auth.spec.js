import { test, expect } from "../fixtures/apiFixture.js";
import { createBookingPayload } from "../utils/testData.js";
import { schemas, validateSchema } from "../utils/schemaValidator.js";

test.describe(
  "Authentication & Authorization",
  { tag: ["@auth", "@smoke", "@regression"] },
  () => {
    test("POST /auth - returns valid token schema for valid credentials", async ({
      request,
    }) => {
      const res = await request.post("/auth", {
        data: {
          username: process.env.API_USERNAME || "admin",
          password: process.env.API_PASSWORD || "password123",
        },
      });
      expect(res.status()).toBe(200);
      validateSchema(schemas.authSchema, await res.json(), "POST /auth");
    });

    test(
      "PUT /booking/:id - rejects unauthenticated request",
      { tag: ["@negative"] },
      async ({ request }) => {
        const res = await request.put("/booking/1", {
          data: createBookingPayload(),
        });
        expect([401, 403]).toContain(res.status());
      },
    );

    test(
      "DELETE /booking/:id - rejects unauthenticated request",
      { tag: ["@negative"] },
      async ({ request }) => {
        const res = await request.delete("/booking/1");
        expect([401, 403]).toContain(res.status());
      },
    );
  },
);
