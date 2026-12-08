import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrlRequest = {
  /** The name of the Crl. */
  name?: string;
  /** The x509 v3 specified certificate revocation list (CRL). */
  crlData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crlRequestSchema: Schema<CrlRequest> = s.object<CrlRequest>(
  {
    name: s.optional(s.string()),
    crlData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
