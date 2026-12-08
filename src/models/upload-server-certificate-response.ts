import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverCertificateMetadataSchema,
  type ServerCertificateMetadata,
} from "./server-certificate-metadata.js";
import { tagSchema, type Tag } from "./tag.js";

export type UploadServerCertificateResponse = {
  serverCertificateMetadata?: ServerCertificateMetadata;
  /**
   * A list of tags that are attached to the new IAM server certificate. The returned list of tags
   * is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM
   * User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadServerCertificateResponseSchema: Schema<UploadServerCertificateResponse> =
  s.object<UploadServerCertificateResponse>(
    {
      serverCertificateMetadata: s.optional(s.lazy(() => serverCertificateMetadataSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        serverCertificateMetadata: "ServerCertificateMetadata",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
