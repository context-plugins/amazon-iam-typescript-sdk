import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceFailureException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceFailureExceptionSchema: Schema<ServiceFailureException> =
  s.object<ServiceFailureException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
