import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerCertificateMetadata = {
  /**
   * The path to the server certificate. For more information about paths, see IAM identifiers in
   * the IAM User Guide.
   */
  path: string;
  /** The name that identifies the server certificate. */
  serverCertificateName: string;
  /**
   * The stable and unique string identifying the server certificate. For more information about
   * IDs, see IAM identifiers in the IAM User Guide.
   */
  serverCertificateId: string;
  /**
   * The Amazon Resource Name (ARN) specifying the server certificate. For more information about
   * ARNs and how to use them in policies, see IAM identifiers in the IAM User Guide.
   */
  arn: string;
  /** The date when the server certificate was uploaded. */
  uploadDate?: Date;
  /** The date on which the certificate is set to expire. */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateMetadataSchema: Schema<ServerCertificateMetadata> =
  s.object<ServerCertificateMetadata>(
    {
      path: s.string(),
      serverCertificateName: s.string(),
      serverCertificateId: s.string(),
      arn: s.string(),
      uploadDate: s.optional(s.dateTime()),
      expiration: s.optional(s.dateTime()),
      _keysMap: {
        path: "Path",
        serverCertificateName: "ServerCertificateName",
        serverCertificateId: "ServerCertificateId",
        arn: "Arn",
        uploadDate: "UploadDate",
        expiration: "Expiration",
      },
    },
    { additionalProperties: s.json() },
  );
