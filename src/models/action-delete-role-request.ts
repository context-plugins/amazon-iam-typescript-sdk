import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRoleRequest = {
  /** @default "DeleteRole" */
  action?: "DeleteRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the role to delete. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteRoleRequestSchema: Schema<ActionDeleteRoleRequest> =
  s.object<ActionDeleteRoleRequest>(
    {
      action: s.defaulted(s.literal("DeleteRole"), "DeleteRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
