import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateAccessKeyRequest = {
  /** @default "CreateAccessKey" */
  action?: "CreateAccessKey";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user that the new key will belong to. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateAccessKeyRequestSchema: Schema<ActionCreateAccessKeyRequest> =
  s.object<ActionCreateAccessKeyRequest>(
    {
      action: s.defaulted(s.literal("CreateAccessKey"), "CreateAccessKey"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
