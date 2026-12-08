import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesanywhereTagSchema, type RolesanywhereTag } from "./rolesanywhere-tag.js";

export type CrlsRequest = {
  /** The name of the certificate revocation list (CRL). */
  name: string;
  /** The x509 v3 specified certificate revocation list (CRL). */
  crlData: string;
  /** Specifies whether the certificate revocation list (CRL) is enabled. */
  enabled?: boolean;
  /** A list of tags to attach to the certificate revocation list (CRL). */
  tags?: RolesanywhereTag[];
  /**
   * The ARN of the TrustAnchor the certificate revocation list (CRL) will provide revocation for.
   */
  trustAnchorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crlsRequestSchema: Schema<CrlsRequest> = s.object<CrlsRequest>(
  {
    name: s.string(),
    crlData: s.string(),
    enabled: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => rolesanywhereTagSchema))),
    trustAnchorArn: s.string(),
  },
  { additionalProperties: s.json() },
);
