import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidCertificateException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidCertificateExceptionSchema: Schema<InvalidCertificateException> =
  s.object<InvalidCertificateException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
