import { faker } from "@faker-js/faker";

export const createBookingPayload = (overrides = {}) => {
  const checkin = faker.date.future({ years: 1 }).toISOString().slice(0, 10);
  const checkoutDate = new Date(checkin);
  checkoutDate.setDate(
    checkoutDate.getDate() + faker.number.int({ min: 1, max: 5 }),
  );

  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 100, max: 500 }),
    depositpaid: faker.datatype.boolean(),
    bookingdates: {
      checkin,
      checkout: checkoutDate.toISOString().slice(0, 10),
    },
    additionalneeds: "Breakfast",
    ...overrides,
  };
};
