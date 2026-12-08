import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRolePolicyRequest = {
  /**
   * The name of the role associated with the policy. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /**
   * The name of the policy document to get. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRolePolicyRequestSchema: Schema<GetRolePolicyRequest> = s.object<GetRolePolicyRequest>(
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
