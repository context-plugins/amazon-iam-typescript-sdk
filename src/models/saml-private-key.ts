import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SamlPrivateKey = {
  /** The unique identifier for the SAML private key. */
  keyId?: string;
  /** The date and time, in ISO 8601 date-time format, when the private key was uploaded. */
  timestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlPrivateKeySchema: Schema<SamlPrivateKey> = s.object<SamlPrivateKey>(
  {
    keyId: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    _keysMap: {
      keyId: "KeyId",
      timestamp: "Timestamp",
    },
  },
  { additionalProperties: s.json() },
);
