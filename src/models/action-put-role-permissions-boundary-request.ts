import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutRolePermissionsBoundaryRequest = {
  /** @default "PutRolePermissionsBoundary" */
  action?: "PutRolePermissionsBoundary";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) of the IAM role for which you want to set the permissions
   * boundary.
   */
  roleName: string;
  /**
   * The ARN of the managed policy that is used to set the permissions boundary for the role. A
   * permissions boundary policy defines the maximum permissions that identity-based policies can
   * grant to an entity, but does not grant permissions. Permissions boundaries do not define the
   * maximum permissions that a resource-based policy can grant to an entity. To learn more, see
   * Permissions boundaries for IAM entities in the IAM User Guide. For more information about
   * policy types, see Policy types in the IAM User Guide.
   */
  permissionsBoundary: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutRolePermissionsBoundaryRequestSchema: Schema<ActionPutRolePermissionsBoundaryRequest> =
  s.object<ActionPutRolePermissionsBoundaryRequest>(
    {
      action: s.defaulted(s.literal("PutRolePermissionsBoundary"), "PutRolePermissionsBoundary"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      permissionsBoundary: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        permissionsBoundary: "PermissionsBoundary",
      },
    },
    { additionalProperties: s.json() },
  );
