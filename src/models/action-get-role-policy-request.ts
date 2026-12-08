import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetRolePolicyRequest = {
  /** @default "GetRolePolicy" */
  action?: "GetRolePolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionGetRolePolicyRequestSchema: Schema<ActionGetRolePolicyRequest> =
  s.object<ActionGetRolePolicyRequest>(
    {
      action: s.defaulted(s.literal("GetRolePolicy"), "GetRolePolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
