import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRolePermissionsBoundaryRequest = {
  /**
   * The name (friendly name, not ARN) of the IAM role from which you want to remove the permissions
   * boundary.
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRolePermissionsBoundaryRequestSchema: Schema<DeleteRolePermissionsBoundaryRequest> =
  s.object<DeleteRolePermissionsBoundaryRequest>(
    {
      roleName: s.string(),
      _keysMap: {
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
