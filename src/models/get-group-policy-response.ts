import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGroupPolicyResponse = {
  /** The group the policy is associated with. */
  groupName: string;
  /** The name of the policy. */
  policyName: string;
  /**
   * The policy document. IAM stores policies in JSON format. However, resources that were created
   * using CloudFormation templates can be formatted in YAML. CloudFormation always converts a YAML
   * policy to JSON format before submitting it to IAM.
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupPolicyResponseSchema: Schema<GetGroupPolicyResponse> = s.object<GetGroupPolicyResponse>(
  {
    groupName: s.string(),
    policyName: s.string(),
    policyDocument: s.string(),
    _keysMap: {
      groupName: "GroupName",
      policyName: "PolicyName",
      policyDocument: "PolicyDocument",
    },
  },
  { additionalProperties: s.json() },
);
