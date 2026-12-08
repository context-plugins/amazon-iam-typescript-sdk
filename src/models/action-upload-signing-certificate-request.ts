import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUploadSigningCertificateRequest = {
  /** @default "UploadSigningCertificate" */
  action?: "UploadSigningCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user the signing certificate is for. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The contents of the signing certificate. The regex pattern used to validate this parameter is a
   * string of characters consisting of the following: Any printable ASCII character ranging from
   * the space character (\u0020) through the end of the ASCII character range The printable
   * characters in the Basic Latin and Latin-1 Supplement character set (through \u00FF) The special
   * characters tab (\u0009), line feed (\u000A), and carriage return (\u000D)
   */
  certificateBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUploadSigningCertificateRequestSchema: Schema<ActionUploadSigningCertificateRequest> =
  s.object<ActionUploadSigningCertificateRequest>(
    {
      action: s.defaulted(s.literal("UploadSigningCertificate"), "UploadSigningCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      certificateBody: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        certificateBody: "CertificateBody",
      },
    },
    { additionalProperties: s.json() },
  );
