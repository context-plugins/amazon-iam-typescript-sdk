import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceUnavailableException = {
  /** The exception message. */
  message: string;
  /** The recommended number of seconds after which the client should retry the request. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceUnavailableExceptionSchema: Schema<ServiceUnavailableException> =
  s.object<ServiceUnavailableException>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
