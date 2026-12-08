import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagRoleRequest = {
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

export const untagRoleRequestSchema: Schema<UntagRoleRequest> = s.object<UntagRoleRequest>(
  {
    roleName: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      roleName: "RoleName",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
