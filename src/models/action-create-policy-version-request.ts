import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreatePolicyVersionRequest = {
  /** @default "CreatePolicyVersion" */
  action?: "CreatePolicyVersion";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the IAM policy to which you want to add a new version. For
   * more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services
   * General Reference.
   */
  policyArn: string;
  /**
   * The JSON policy document that you want to use as the content for this new version of the
   * policy. You must provide policies in JSON format in IAM. However, for CloudFormation templates
   * formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always
   * converts a YAML policy to JSON format before submitting it to IAM. The maximum length of the
   * policy document that you can pass in this operation, including whitespace, is listed below. To
   * view the maximum character counts of a managed policy with no whitespaces, see IAM and STS
   * character quotas. The regex pattern used to v
   */
  policyDocument: string;
  /**
   * Specifies whether to set this version as the policy's default version. When this parameter is
   * true, the new policy version becomes the operative version. That is, it becomes the version
   * that is in effect for the IAM users, groups, and roles that the policy is attached to. For more
   * information about managed policy versions, see Versioning for managed policies in the IAM User
   * Guide.
   */
  setAsDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreatePolicyVersionRequestSchema: Schema<ActionCreatePolicyVersionRequest> =
  s.object<ActionCreatePolicyVersionRequest>(
    {
      action: s.defaulted(s.literal("CreatePolicyVersion"), "CreatePolicyVersion"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policyArn: s.string(),
      policyDocument: s.string(),
      setAsDefault: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyArn: "PolicyArn",
        policyDocument: "PolicyDocument",
        setAsDefault: "SetAsDefault",
      },
    },
    { additionalProperties: s.json() },
  );
