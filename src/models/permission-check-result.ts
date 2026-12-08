import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The result of the permission check, indicating whether the caller has sufficient permissions to
 * cover the requested permissions. This is an approximate result. ALLOWED : The caller has
 * sufficient permissions cover all the requested permissions. DENIED : The caller does not have
 * sufficient permissions to cover all the requested permissions. UNSURE : It is not possible to
 * determine whether the caller has all the permissions needed. This output is most likely for cases
 * when the caller has permissions with conditions.
 */
export const PermissionCheckResult = {
  Allowed: "ALLOWED",
  Denied: "DENIED",
  Unsure: "UNSURE",
} as const;
export type PermissionCheckResult =
  | (typeof PermissionCheckResult)[keyof typeof PermissionCheckResult]
  | (string & {});

export const permissionCheckResultSchema: EnumSchema<PermissionCheckResult> =
  s.enumOf<PermissionCheckResult>(PermissionCheckResult);
