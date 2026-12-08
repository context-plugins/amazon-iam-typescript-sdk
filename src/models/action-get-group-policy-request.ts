import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetGroupPolicyRequest = {
  /** @default "GetGroupPolicy" */
  action?: "GetGroupPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the group the policy is associated with. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  groupName: string;
  /**
   * The name of the policy document to get. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetGroupPolicyRequestSchema: Schema<ActionGetGroupPolicyRequest> =
  s.object<ActionGetGroupPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetGroupPolicy"), "GetGroupPolicy"),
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
