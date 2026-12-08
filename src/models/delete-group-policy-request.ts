import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGroupPolicyRequest = {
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

export const deleteGroupPolicyRequestSchema: Schema<DeleteGroupPolicyRequest> =
  s.object<DeleteGroupPolicyRequest>(
    {
      groupName: s.string(),
      policyName: s.string(),
      _keysMap: {
        groupName: "GroupName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
