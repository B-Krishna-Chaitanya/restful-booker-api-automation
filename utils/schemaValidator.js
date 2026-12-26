import Ajv from "ajv";
import authSchema from "../schemas/auth.schema.json" with { type: "json" };
import bookingSchema from "../schemas/booking.schema.json" with { type: "json" };
import createBookingSchema from "../schemas/create-booking.schema.json" with { type: "json" };

const ajv = new Ajv({ allErrors: true });

export const schemas = {
  authSchema,
  bookingSchema,
  createBookingSchema,
};

// Helper that compiles and validates a response, throwing readable error messages
export function validateSchema(schema, data, label = "response") {
  const validate = ajv.compile(schema);
  if (!validate(data)) {
    const errors = validate.errors
      .map((e) => `${e.instancePath || "/"} ${e.message}`)
      .join("; ");
    throw new Error(`Schema mismatch in ${label}: ${errors}`);
  }
}
