import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutboundWebIdentityFederationDisabledExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundWebIdentityFederationDisabledExceptionErrorSchema: Schema<OutboundWebIdentityFederationDisabledExceptionError> =
  s.object<OutboundWebIdentityFederationDisabledExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
