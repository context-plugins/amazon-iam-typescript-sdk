import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the policy. */
export const SourcePolicyType = {
  User: "user",
  Group: "group",
  Role: "role",
  AwsManaged: "aws-managed",
  UserManaged: "user-managed",
  Resource: "resource",
  None: "none",
} as const;
export type SourcePolicyType = (typeof SourcePolicyType)[keyof typeof SourcePolicyType] | (string & {});

export const sourcePolicyTypeSchema: EnumSchema<SourcePolicyType> =
  s.enumOf<SourcePolicyType>(SourcePolicyType);
