import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRolePolicyRequest = {
  /** @default "DeleteRolePolicy" */
  action?: "DeleteRolePolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) identifying the role that the policy is embedded in. This
   * parameter allows (through its regex pattern) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  roleName: string;
  /**
   * The name of the inline policy to delete from the specified IAM role. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteRolePolicyRequestSchema: Schema<ActionDeleteRolePolicyRequest> =
  s.object<ActionDeleteRolePolicyRequest>(
    {
      action: s.defaulted(s.literal("DeleteRolePolicy"), "DeleteRolePolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
