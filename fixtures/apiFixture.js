import { test as base, expect } from "@playwright/test";
import { createBookingPayload } from "../utils/testData.js";

export const test = base.extend({
  // Fixture 1: Fetches an auth token once per test for PUT, PATCH, DELETE calls
  authHeaders: async ({ request }, use) => {
    const res = await request.post("/auth", {
      data: {
        username: process.env.API_USERNAME || "admin",
        password: process.env.API_PASSWORD || "password123",
      },
    });
    expect(res.ok(), "Auth request must succeed").toBeTruthy();

    const { token } = await res.json();
    expect(token).toBeTruthy();

    await use({ Cookie: `token=${token}` });
  },

  // Fixture 2: Creates a booking before the test and automatically deletes it afterward
  booking: async ({ request, authHeaders }, use) => {
    const payload = createBookingPayload();
    const res = await request.post("/booking", { data: payload });
    expect(res.status()).toBe(200);

    const { bookingid } = await res.json();
    await use({ id: bookingid, payload });

    // Teardown: clean up test data (ignore 404/405 if the test already deleted it)
    await request.delete(`/booking/${bookingid}`, { headers: authHeaders });
  },
});

export { expect };
