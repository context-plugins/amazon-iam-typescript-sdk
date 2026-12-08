import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRolePolicyRequest = {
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

export const deleteRolePolicyRequestSchema: Schema<DeleteRolePolicyRequest> =
  s.object<DeleteRolePolicyRequest>(
    {
      roleName: s.string(),
      policyName: s.string(),
      _keysMap: {
        roleName: "RoleName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
