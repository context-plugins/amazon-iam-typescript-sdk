import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateAssumeRolePolicyRequest = {
  /** @default "UpdateAssumeRolePolicy" */
  action?: "UpdateAssumeRolePolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the role to update with the new policy. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /**
   * The policy that grants an entity permission to assume the role. You must provide policies in
   * JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide
   * the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format
   * before submitting it to IAM. The regex pattern used to validate this parameter is a string of
   * characters consisting of the following: Any printable ASCII character ranging from the space
   * character (\u0020) through the end of the ASCII character range The printable characters in the
   * Basic Latin and Latin-1 Supplement c
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateAssumeRolePolicyRequestSchema: Schema<ActionUpdateAssumeRolePolicyRequest> =
  s.object<ActionUpdateAssumeRolePolicyRequest>(
    {
      action: s.defaulted(s.literal("UpdateAssumeRolePolicy"), "UpdateAssumeRolePolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      policyDocument: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        policyDocument: "PolicyDocument",
      },
    },
    { additionalProperties: s.json() },
  );
