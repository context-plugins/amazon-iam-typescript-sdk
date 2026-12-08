import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSigningCertificateRequest = {
  /** @default "DeleteSigningCertificate" */
  action?: "DeleteSigningCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user the signing certificate belongs to. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The ID of the signing certificate to delete. The format of this parameter, as described by its
   * regex pattern, is a string of characters that can be upper- or lower-cased letters or digits.
   */
  certificateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSigningCertificateRequestSchema: Schema<ActionDeleteSigningCertificateRequest> =
  s.object<ActionDeleteSigningCertificateRequest>(
    {
      action: s.defaulted(s.literal("DeleteSigningCertificate"), "DeleteSigningCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      certificateId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        certificateId: "CertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
