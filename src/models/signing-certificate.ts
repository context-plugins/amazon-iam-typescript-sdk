import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusSigningCertificateSchema,
  type StatusSigningCertificate,
} from "./status-signing-certificate.js";

export type SigningCertificate = {
  /** The name of the user the signing certificate is associated with. */
  userName: string;
  /** The ID for the signing certificate. */
  certificateId: string;
  /** The contents of the signing certificate. */
  certificateBody: string;
  /**
   * The status of the signing certificate. Active means that the key is valid for API calls, while
   * Inactive means it is not.
   */
  status: StatusSigningCertificate;
  /** The date when the signing certificate was uploaded. */
  uploadDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingCertificateSchema: Schema<SigningCertificate> = s.object<SigningCertificate>(
  {
    userName: s.string(),
    certificateId: s.string(),
    certificateBody: s.string(),
    status: statusSigningCertificateSchema,
    uploadDate: s.optional(s.dateTime()),
    _keysMap: {
      userName: "UserName",
      certificateId: "CertificateId",
      certificateBody: "CertificateBody",
      status: "Status",
      uploadDate: "UploadDate",
    },
  },
  { additionalProperties: s.json() },
);
