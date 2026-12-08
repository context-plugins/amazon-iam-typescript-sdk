import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The policy type. For more information about these policy types, see Managed policies and inline
 * policies in the IAM User Guide.
 */
export const PolicyType = {
  Inline: "INLINE",
  Managed: "MANAGED",
} as const;
export type PolicyType = (typeof PolicyType)[keyof typeof PolicyType] | (string & {});

export const policyTypeSchema: EnumSchema<PolicyType> = s.enumOf<PolicyType>(PolicyType);
