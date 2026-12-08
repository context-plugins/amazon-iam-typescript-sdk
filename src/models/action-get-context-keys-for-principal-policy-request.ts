import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetContextKeysForPrincipalPolicyRequest = {
  /** @default "GetContextKeysForPrincipalPolicy" */
  action?: "GetContextKeysForPrincipalPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of a user, group, or role whose policies contain the context keys that you want listed.
   * If you specify a user, the list includes context keys that are found in all policies that are
   * attached to the user. The list also includes all groups that the user is a member of. If you
   * pick a group or a role, then it includes only those context keys that are found in policies
   * attached to that entity. Note that all parameters are shown in unencoded form here for clarity,
   * but must be URL encoded to be included as a part of a real HTML request. For more information
   * about ARNs, see Amazon Resource Nam
   */
  policySourceArn: string;
  /**
   * An optional list of additional policies for which you want the list of context keys that are
   * referenced. The regex pattern used to validate this parameter is a string of characters
   * consisting of the following: Any printable ASCII character ranging from the space character
   * (\u0020) through the end of the ASCII character range The printable characters in the Basic
   * Latin and Latin-1 Supplement character set (through \u00FF) The special characters tab
   * (\u0009), line feed (\u000A), and carriage return (\u000D)
   */
  policyInputList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetContextKeysForPrincipalPolicyRequestSchema: Schema<ActionGetContextKeysForPrincipalPolicyRequest> =
  s.object<ActionGetContextKeysForPrincipalPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetContextKeysForPrincipalPolicy"), "GetContextKeysForPrincipalPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policySourceArn: s.string(),
      policyInputList: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        policySourceArn: "PolicySourceArn",
        policyInputList: "PolicyInputList",
      },
    },
    { additionalProperties: s.json() },
  );
