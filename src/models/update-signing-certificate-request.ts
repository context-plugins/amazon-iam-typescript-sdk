import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantTpbctmSchema, type StatusVariantTpbctm } from "./status-variant-tpbctm.js";

export type UpdateSigningCertificateRequest = {
  /**
   * The name of the IAM user the signing certificate belongs to. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The ID of the signing certificate you want to update. This parameter allows (through its regex
   * pattern) a string of characters that can consist of any upper or lowercased letter or digit.
   */
  certificateId: string;
  /**
   * The status you want to assign to the certificate. Active means that the certificate can be used
   * for programmatic calls to Amazon Web Services Inactive means that the certificate cannot be
   * used.
   */
  status: StatusVariantTpbctm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSigningCertificateRequestSchema: Schema<UpdateSigningCertificateRequest> =
  s.object<UpdateSigningCertificateRequest>(
    {
      userName: s.optional(s.string()),
      certificateId: s.string(),
      status: statusVariantTpbctmSchema,
      _keysMap: {
        userName: "UserName",
        certificateId: "CertificateId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
