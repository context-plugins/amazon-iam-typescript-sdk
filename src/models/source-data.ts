import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type SourceData = {
  /**
   * The PEM-encoded data for the certificate anchor. Included for trust anchors of type
   * CERTIFICATE_BUNDLE.
   */
  x509CertificateData?: string;
  /**
   * The root certificate of the Private Certificate Authority specified by this ARN is used in
   * trust validation for temporary credential requests. Included for trust anchors of type
   * AWS_ACM_PCA.
   */
  acmPcaArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDataSchema: Schema<SourceData> = s.object<SourceData>(
  {
    x509CertificateData: s.optional(s.string()),
    acmPcaArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
