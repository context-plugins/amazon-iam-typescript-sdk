import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetUserPolicyRequest = {
  /** @default "GetUserPolicy" */
  action?: "GetUserPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user who the policy is associated with. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The name of the policy document to get. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetUserPolicyRequestSchema: Schema<ActionGetUserPolicyRequest> =
  s.object<ActionGetUserPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetUserPolicy"), "GetUserPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
