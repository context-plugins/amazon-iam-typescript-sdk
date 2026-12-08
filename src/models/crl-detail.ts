import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrlDetail = {
  /** The unique identifier of the certificate revocation list (CRL). */
  crlId?: string;
  /** The ARN of the certificate revocation list (CRL). */
  crlArn?: string;
  /** The name of the certificate revocation list (CRL). */
  name?: string;
  /** Indicates whether the certificate revocation list (CRL) is enabled. */
  enabled?: boolean;
  /** The state of the certificate revocation list (CRL) after a read or write operation. */
  crlData?: string;
  /**
   * The ARN of the TrustAnchor the certificate revocation list (CRL) will provide revocation for.
   */
  trustAnchorArn?: string;
  /** The ISO-8601 timestamp when the certificate revocation list (CRL) was created. */
  createdAt?: string;
  /** The ISO-8601 timestamp when the certificate revocation list (CRL) was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crlDetailSchema: Schema<CrlDetail> = s.object<CrlDetail>(
  {
    crlId: s.optional(s.string()),
    crlArn: s.optional(s.string()),
    name: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    crlData: s.optional(s.string()),
    trustAnchorArn: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
