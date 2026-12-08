import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyRole = {
  /** The name (friendly name, not ARN) identifying the role. */
  roleName?: string;
  /**
   * The stable and unique string identifying the role. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  roleId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyRoleSchema: Schema<PolicyRole> = s.object<PolicyRole>(
  {
    roleName: s.optional(s.string()),
    roleId: s.optional(s.string()),
    _keysMap: {
      roleName: "RoleName",
      roleId: "RoleId",
    },
  },
  { additionalProperties: s.json() },
);
