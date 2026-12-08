import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAccessKeyRequest = {
  /**
   * The name of the user whose access key pair you want to delete. This parameter allows (through
   * its regex pattern) a string of characters consisting of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The access key ID for the access key ID and secret access key you want to delete. This
   * parameter allows (through its regex pattern) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   */
  accessKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAccessKeyRequestSchema: Schema<DeleteAccessKeyRequest> = s.object<DeleteAccessKeyRequest>(
  {
    userName: s.optional(s.string()),
    accessKeyId: s.string(),
    _keysMap: {
      userName: "UserName",
      accessKeyId: "AccessKeyId",
    },
  },
  { additionalProperties: s.json() },
);
