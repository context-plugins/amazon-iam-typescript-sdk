import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The policy usage method to use for filtering the results. To list only permissions policies, set
 * PolicyUsageFilter to PermissionsPolicy. To list only the policies used to set permissions
 * boundaries, set the value to PermissionsBoundary. This parameter is optional. If it is not
 * included, all policies are returned.
 */
export const PolicyUsageFilter = {
  PermissionsPolicy: "PermissionsPolicy",
  PermissionsBoundary: "PermissionsBoundary",
} as const;
export type PolicyUsageFilter = (typeof PolicyUsageFilter)[keyof typeof PolicyUsageFilter] | (string & {});

export const policyUsageFilterSchema: EnumSchema<PolicyUsageFilter> =
  s.enumOf<PolicyUsageFilter>(PolicyUsageFilter);
