import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantAkjshqSchema, type StatusVariantAkjshq } from "./status-variant-akjshq.js";

export type UpdateAccessKeyRequest = {
  /**
   * The name of the user whose key you want to update. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The access key ID of the secret access key you want to update. This parameter allows (through
   * its regex pattern) a string of characters that can consist of any upper or lowercased letter or
   * digit.
   */
  accessKeyId: string;
  /**
   * The status you want to assign to the secret access key. Active means that the key can be used
   * for programmatic calls to Amazon Web Services, while Inactive means that the key cannot be
   * used.
   */
  status: StatusVariantAkjshq;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccessKeyRequestSchema: Schema<UpdateAccessKeyRequest> = s.object<UpdateAccessKeyRequest>(
  {
    userName: s.optional(s.string()),
    accessKeyId: s.string(),
    status: statusVariantAkjshqSchema,
    _keysMap: {
      userName: "UserName",
      accessKeyId: "AccessKeyId",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
