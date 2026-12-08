import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionTagServerCertificateRequest = {
  /** @default "TagServerCertificate" */
  action?: "TagServerCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionTagServerCertificateRequestSchema: Schema<ActionTagServerCertificateRequest> =
  s.object<ActionTagServerCertificateRequest>(
    {
      action: s.defaulted(s.literal("TagServerCertificate"), "TagServerCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serverCertificateName: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        serverCertificateName: "ServerCertificateName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
