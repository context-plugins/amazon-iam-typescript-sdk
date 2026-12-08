import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteUserPolicyRequest = {
  /** @default "DeleteUserPolicy" */
  action?: "DeleteUserPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) identifying the user that the policy is embedded in. This
   * parameter allows (through its regex pattern) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  userName: string;
  /**
   * The name identifying the policy document to delete. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteUserPolicyRequestSchema: Schema<ActionDeleteUserPolicyRequest> =
  s.object<ActionDeleteUserPolicyRequest>(
    {
      action: s.defaulted(s.literal("DeleteUserPolicy"), "DeleteUserPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
