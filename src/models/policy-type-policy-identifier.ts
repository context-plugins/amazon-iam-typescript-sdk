import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The policy type to identify. All policies of the specified type are matched. */
export const PolicyTypePolicyIdentifier = {
  Inline: "inline",
  AwsManaged: "aws-managed",
  UserManaged: "user-managed",
  PermissionBoundary: "permission-boundary",
  Scp: "scp",
  Rcp: "rcp",
} as const;
export type PolicyTypePolicyIdentifier =
  | (typeof PolicyTypePolicyIdentifier)[keyof typeof PolicyTypePolicyIdentifier]
  | (string & {});

export const policyTypePolicyIdentifierSchema: EnumSchema<PolicyTypePolicyIdentifier> =
  s.enumOf<PolicyTypePolicyIdentifier>(PolicyTypePolicyIdentifier);
