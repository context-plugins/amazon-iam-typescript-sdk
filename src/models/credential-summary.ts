import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CredentialSummary = {
  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential
   * request.
   */
  seenAt?: string;
  /** The serial number of the certificate. */
  serialNumber?: string;
  /**
   * The fully qualified domain name of the issuing certificate for the presented end-entity
   * certificate.
   */
  issuer?: string;
  /** Indicates whether the credential is enabled. */
  enabled?: boolean;
  /** The PEM-encoded data of the certificate. */
  x509CertificateData?: string;
  /** Indicates whether the temporary credential request was successful. */
  failed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialSummarySchema: Schema<CredentialSummary> = s.object<CredentialSummary>(
  {
    seenAt: s.optional(s.string()),
    serialNumber: s.optional(s.string()),
    issuer: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    x509CertificateData: s.optional(s.string()),
    failed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
