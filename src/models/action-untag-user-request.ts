import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagUserRequest = {
  /** @default "UntagUser" */
  action?: "UntagUser";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user from which you want to remove tags. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified user.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagUserRequestSchema: Schema<ActionUntagUserRequest> = s.object<ActionUntagUserRequest>(
  {
    action: s.defaulted(s.literal("UntagUser"), "UntagUser"),
    version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
    userName: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      action: "Action",
      version: "Version",
      userName: "UserName",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
