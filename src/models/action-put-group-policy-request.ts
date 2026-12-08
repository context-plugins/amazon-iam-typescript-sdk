import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutGroupPolicyRequest = {
  /** @default "PutGroupPolicy" */
  action?: "PutGroupPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the group to associate the policy with. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-.
   */
  groupName: string;
  /**
   * The name of the policy document. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /**
   * The policy document. You must provide policies in JSON format in IAM. However, for
   * CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format.
   * CloudFormation always converts a YAML policy to JSON format before submitting it to IAM. The
   * regex pattern used to validate this parameter is a string of characters consisting of the
   * following: Any printable ASCII character ranging from the space character (\u0020) through the
   * end of the ASCII character range The printable characters in the Basic Latin and Latin-1
   * Supplement character set (through \u00FF) The special c
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutGroupPolicyRequestSchema: Schema<ActionPutGroupPolicyRequest> =
  s.object<ActionPutGroupPolicyRequest>(
    {
      action: s.defaulted(s.literal("PutGroupPolicy"), "PutGroupPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      groupName: s.string(),
      policyName: s.string(),
      policyDocument: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupName: "GroupName",
        policyName: "PolicyName",
        policyDocument: "PolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
