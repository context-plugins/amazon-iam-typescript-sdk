import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagServerCertificateRequest = {
  /**
   * The name of the IAM server certificate to which you want to add tags. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  serverCertificateName: string;
  /**
   * The list of tags that you want to attach to the IAM server certificate. Each tag consists of a
   * key name and an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagServerCertificateRequestSchema: Schema<TagServerCertificateRequest> =
  s.object<TagServerCertificateRequest>(
    {
      serverCertificateName: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        serverCertificateName: "ServerCertificateName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
