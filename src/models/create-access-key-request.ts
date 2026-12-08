import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccessKeyRequest = {
  /**
   * The name of the IAM user that the new key will belong to. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessKeyRequestSchema: Schema<CreateAccessKeyRequest> = s.object<CreateAccessKeyRequest>(
  {
    userName: s.optional(s.string()),
    _keysMap: {
      userName: "UserName",
    },
  },
  { additionalProperties: s.json() },
);
