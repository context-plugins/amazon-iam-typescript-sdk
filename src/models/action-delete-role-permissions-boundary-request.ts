import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRolePermissionsBoundaryRequest = {
  /** @default "DeleteRolePermissionsBoundary" */
  action?: "DeleteRolePermissionsBoundary";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions
   * boundary.
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteRolePermissionsBoundaryRequestSchema: Schema<ActionDeleteRolePermissionsBoundaryRequest> =
  s.object<ActionDeleteRolePermissionsBoundaryRequest>(
    {
      action: s.defaulted(s.literal("DeleteRolePermissionsBoundary"), "DeleteRolePermissionsBoundary"),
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
