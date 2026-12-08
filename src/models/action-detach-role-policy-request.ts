import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetachRolePolicyRequest = {
  /** @default "DetachRolePolicy" */
  action?: "DetachRolePolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) of the IAM role to detach the policy from. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  roleName: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM policy you want to detach. For more information about
   * ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General Reference.
   */
  policyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetachRolePolicyRequestSchema: Schema<ActionDetachRolePolicyRequest> =
  s.object<ActionDetachRolePolicyRequest>(
    {
      action: s.defaulted(s.literal("DetachRolePolicy"), "DetachRolePolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      policyArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        policyArn: "PolicyArn",
      },
    },
    { additionalProperties: s.json() },
  );
