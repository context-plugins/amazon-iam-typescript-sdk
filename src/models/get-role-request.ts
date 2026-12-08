import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRoleRequest = {
  /**
   * The name of the IAM role to get information about. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoleRequestSchema: Schema<GetRoleRequest> = s.object<GetRoleRequest>(
  {
    roleName: s.string(),
    _keysMap: {
      roleName: "RoleName",
    },
  },
  { additionalProperties: s.json() },
);
