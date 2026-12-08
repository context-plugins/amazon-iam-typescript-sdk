import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PasswordPolicyViolationException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passwordPolicyViolationExceptionSchema: Schema<PasswordPolicyViolationException> =
  s.object<PasswordPolicyViolationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
