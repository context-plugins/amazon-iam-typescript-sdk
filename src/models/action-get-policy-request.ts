import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetPolicyRequest = {
  /** @default "GetPolicy" */
  action?: "GetPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the managed policy that you want information about. For more
   * information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General
   * Reference.
   */
  policyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetPolicyRequestSchema: Schema<ActionGetPolicyRequest> = s.object<ActionGetPolicyRequest>(
  {
    action: s.defaulted(s.literal("GetPolicy"), "GetPolicy"),
    version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
    policyArn: s.string(),
    _keysMap: {
      action: "Action",
      version: "Version",
      policyArn: "PolicyArn",
    },
  },
  { additionalProperties: s.json() },
);
