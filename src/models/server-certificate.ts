import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverCertificateMetadataSchema,
  type ServerCertificateMetadata,
} from "./server-certificate-metadata.js";
import { tagSchema, type Tag } from "./tag.js";

export type ServerCertificate = {
  serverCertificateMetadata: ServerCertificateMetadata;
  /** The contents of the public key certificate. */
  certificateBody: string;
  /** The contents of the public key certificate chain. */
  certificateChain?: string;
  /**
   * A list of tags that are attached to the server certificate. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverCertificateSchema: Schema<ServerCertificate> = s.object<ServerCertificate>(
  {
    serverCertificateMetadata: serverCertificateMetadataSchema,
    certificateBody: s.string(),
    certificateChain: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      serverCertificateMetadata: "ServerCertificateMetadata",
      certificateBody: "CertificateBody",
      certificateChain: "CertificateChain",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
