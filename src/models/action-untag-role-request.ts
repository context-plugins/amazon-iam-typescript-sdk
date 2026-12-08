import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagRoleRequest = {
  /** @default "UntagRole" */
  action?: "UntagRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM role from which you want to remove tags. This parameter accepts (through
   * its regex pattern) a string of characters that consist of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified role.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagRoleRequestSchema: Schema<ActionUntagRoleRequest> = s.object<ActionUntagRoleRequest>(
  {
    action: s.defaulted(s.literal("UntagRole"), "UntagRole"),
    version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
    roleName: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      action: "Action",
      version: "Version",
      roleName: "RoleName",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
