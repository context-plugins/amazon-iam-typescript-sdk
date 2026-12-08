import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The permissions boundary usage type that indicates what type of IAM resource is used as the
 * permissions boundary for an entity. This data type can only have a value of Policy.
 */
export const PermissionsBoundaryType = {
  PermissionsBoundaryPolicy: "PermissionsBoundaryPolicy",
} as const;
export type PermissionsBoundaryType =
  | (typeof PermissionsBoundaryType)[keyof typeof PermissionsBoundaryType]
  | (string & {});

export const permissionsBoundaryTypeSchema: EnumSchema<PermissionsBoundaryType> =
  s.enumOf<PermissionsBoundaryType>(PermissionsBoundaryType);
