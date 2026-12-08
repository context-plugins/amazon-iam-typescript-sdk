import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutboundWebIdentityFederationDisabledException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundWebIdentityFederationDisabledExceptionSchema: Schema<OutboundWebIdentityFederationDisabledException> =
  s.object<OutboundWebIdentityFederationDisabledException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
