import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutUserPermissionsBoundaryRequest = {
  /**
   * The name (friendly name, not ARN) of the IAM user for which you want to set the permissions
   * boundary.
   */
  userName: string;
  /**
   * The ARN of the managed policy that is used to set the permissions boundary for the user. A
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

export const putUserPermissionsBoundaryRequestSchema: Schema<PutUserPermissionsBoundaryRequest> =
  s.object<PutUserPermissionsBoundaryRequest>(
    {
      userName: s.string(),
      permissionsBoundary: s.string(),
      _keysMap: {
        userName: "UserName",
        permissionsBoundary: "PermissionsBoundary",
      },
    },
    { additionalProperties: s.json() },
  );
