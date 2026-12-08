import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionsBoundaryTypeSchema, type PermissionsBoundaryType } from "./permissions-boundary-type.js";

export type AttachedPermissionsBoundary = {
  /**
   * The permissions boundary usage type that indicates what type of IAM resource is used as the
   * permissions boundary for an entity. This data type can only have a value of Policy.
   */
  permissionsBoundaryType?: PermissionsBoundaryType;
  /** The ARN of the policy used to set the permissions boundary for the user or role. */
  permissionsBoundaryArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedPermissionsBoundarySchema: Schema<AttachedPermissionsBoundary> =
  s.object<AttachedPermissionsBoundary>(
    {
      permissionsBoundaryType: s.optional(s.lazy(() => permissionsBoundaryTypeSchema)),
      permissionsBoundaryArn: s.optional(s.string()),
      _keysMap: {
        permissionsBoundaryType: "PermissionsBoundaryType",
        permissionsBoundaryArn: "PermissionsBoundaryArn",
      },
    },
    { additionalProperties: s.json() },
  );
