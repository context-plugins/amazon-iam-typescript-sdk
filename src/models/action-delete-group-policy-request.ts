import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteGroupPolicyRequest = {
  /** @default "DeleteGroupPolicy" */
  action?: "DeleteGroupPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) identifying the group that the policy is embedded in. This
   * parameter allows (through its regex pattern) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  groupName: string;
  /**
   * The name identifying the policy document to delete. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteGroupPolicyRequestSchema: Schema<ActionDeleteGroupPolicyRequest> =
  s.object<ActionDeleteGroupPolicyRequest>(
    {
      action: s.defaulted(s.literal("DeleteGroupPolicy"), "DeleteGroupPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      groupName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupName: "GroupName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
