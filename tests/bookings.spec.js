import { test, expect } from "../fixtures/apiFixture.js";
import { createBookingPayload } from "../utils/testData.js";
import { schemas, validateSchema } from "../utils/schemaValidator.js";

test.describe("Bookings CRUD & Query Flow", { tag: ["@regression"] }, () => {
  test(
    "Chained CRUD lifecycle: POST -> GET -> PUT -> PATCH -> DELETE -> 404",
    { tag: ["@smoke"] },
    async ({ request, authHeaders }) => {
      // 1. Create booking and capture ID
      const payload = createBookingPayload();
      const createRes = await request.post("/booking", { data: payload });
      expect(createRes.status()).toBe(200);

      const created = await createRes.json();
      validateSchema(schemas.createBookingSchema, created, "POST /booking");
      const bookingId = created.bookingid;

      // 2. Chain bookingId into GET and verify data + schema
      const getRes = await request.get(`/booking/${bookingId}`);
      expect(getRes.status()).toBe(200);
      const fetched = await getRes.json();
      validateSchema(schemas.bookingSchema, fetched, "GET /booking/:id");
      expect(fetched.firstname).toBe(payload.firstname);

      // 3. Chain bookingId + authHeaders into full replacement (PUT)
      const updatedPayload = createBookingPayload({
        firstname: payload.firstname,
        lastname: "Updated",
        totalprice: 250,
      });
      const putRes = await request.put(`/booking/${bookingId}`, {
        headers: authHeaders,
        data: updatedPayload,
      });
      expect(putRes.status()).toBe(200);
      const putBody = await putRes.json();
      validateSchema(schemas.bookingSchema, putBody, "PUT /booking/:id");
      expect(putBody.lastname).toBe("Updated");

      // 4. Partial update (PATCH)
      const patchRes = await request.patch(`/booking/${bookingId}`, {
        headers: authHeaders,
        data: { additionalneeds: "Late checkout" },
      });
      expect(patchRes.status()).toBe(200);
      const patchBody = await patchRes.json();
      validateSchema(schemas.bookingSchema, patchBody, "PATCH /booking/:id");
      expect(patchBody.additionalneeds).toBe("Late checkout");

      // 5. Delete booking and confirm 404
      const deleteRes = await request.delete(`/booking/${bookingId}`, {
        headers: authHeaders,
      });
      expect([200, 201, 204]).toContain(deleteRes.status());

      const afterDeleteRes = await request.get(`/booking/${bookingId}`);
      expect(afterDeleteRes.status()).toBe(404);
    },
  );

  test("GET /booking - filters bookings by firstname using auto-cleanup fixture", async ({
    request,
    booking,
  }) => {
    const res = await request.get("/booking", {
      params: { firstname: booking.payload.firstname },
    });
    expect(res.status()).toBe(200);

    const list = await res.json();
    expect(list.some((item) => item.bookingid === booking.id)).toBeTruthy();
  });
});
