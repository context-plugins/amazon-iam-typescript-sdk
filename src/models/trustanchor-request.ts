import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type TrustanchorRequest = {
  /** The name of the trust anchor. */
  name?: string;
  source?: Source;
  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL
   * distribution points.
   */
  crlDpRevocationEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustanchorRequestSchema: Schema<TrustanchorRequest> = s.object<TrustanchorRequest>(
  {
    name: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    crlDpRevocationEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
