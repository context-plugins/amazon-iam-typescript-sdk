import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the permission check for the delegation request. This value indicates the status of
 * the process to check whether the caller has sufficient permissions to cover the requested actions
 * in the delegation request. Since this is an asynchronous process, there are three potential
 * values: IN_PROGRESS : The permission check process has started. COMPLETED : The permission check
 * process has completed. The PermissionCheckResult will include the result. FAILED : The permission
 * check process has failed.
 */
export const PermissionCheckStatus = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type PermissionCheckStatus =
  | (typeof PermissionCheckStatus)[keyof typeof PermissionCheckStatus]
  | (string & {});

export const permissionCheckStatusSchema: EnumSchema<PermissionCheckStatus> =
  s.enumOf<PermissionCheckStatus>(PermissionCheckStatus);
