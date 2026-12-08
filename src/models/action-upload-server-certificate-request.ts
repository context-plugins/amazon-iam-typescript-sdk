import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionUploadServerCertificateRequest = {
  /** @default "UploadServerCertificate" */
  action?: "UploadServerCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The path for the server certificate. For more information about paths, see IAM identifiers in
   * the IAM User Guide. This parameter is optional. If it is not included, it defaults to a slash
   * (/). This parameter allows (through its regex pattern) a string of characters consisting of
   * either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   * In addition, it can contain any ASCII character from the ! (\u0021) through the DEL character
   * (\u007F), including most punctuation characters, digits, and upper and lowercased letters. If
   * you are uploading a server certificat
   */
  path?: string;
  /**
   * The name for the server certificate. Do not include the path in this value. The name of the
   * certificate cannot contain any spaces. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  serverCertificateName: string;
  /**
   * The contents of the public key certificate in PEM-encoded format. The regex pattern used to
   * validate this parameter is a string of characters consisting of the following: Any printable
   * ASCII character ranging from the space character (\u0020) through the end of the ASCII
   * character range The printable characters in the Basic Latin and Latin-1 Supplement character
   * set (through \u00FF) The special characters tab (\u0009), line feed (\u000A), and carriage
   * return (\u000D)
   */
  certificateBody: string;
  /**
   * The contents of the private key in PEM-encoded format. The regex pattern used to validate this
   * parameter is a string of characters consisting of the following: Any printable ASCII character
   * ranging from the space character (\u0020) through the end of the ASCII character range The
   * printable characters in the Basic Latin and Latin-1 Supplement character set (through \u00FF)
   * The special characters tab (\u0009), line feed (\u000A), and carriage return (\u000D)
   */
  privateKey: string;
  /**
   * The contents of the certificate chain. This is typically a concatenation of the PEM-encoded
   * public key certificates of the chain. The regex pattern used to validate this parameter is a
   * string of characters consisting of the following: Any printable ASCII character ranging from
   * the space character (\u0020) through the end of the ASCII character range The printable
   * characters in the Basic Latin and Latin-1 Supplement character set (through \u00FF) The special
   * characters tab (\u0009), line feed (\u000A), and carriage return (\u000D)
   */
  certificateChain?: string;
  /**
   * A list of tags that you want to attach to the new IAM server certificate resource. Each tag
   * consists of a key name and an associated value. For more information about tagging, see Tagging
   * IAM resources in the IAM User Guide. If any one of the tags is invalid or if you exceed the
   * allowed maximum number of tags, then the entire request fails and the resource is not created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUploadServerCertificateRequestSchema: Schema<ActionUploadServerCertificateRequest> =
  s.object<ActionUploadServerCertificateRequest>(
    {
      action: s.defaulted(s.literal("UploadServerCertificate"), "UploadServerCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      path: s.optional(s.string()),
      serverCertificateName: s.string(),
      certificateBody: s.string(),
      privateKey: s.string(),
      certificateChain: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        path: "Path",
        serverCertificateName: "ServerCertificateName",
        certificateBody: "CertificateBody",
        privateKey: "PrivateKey",
        certificateChain: "CertificateChain",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
