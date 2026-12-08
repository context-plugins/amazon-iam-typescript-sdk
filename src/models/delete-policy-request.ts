import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePolicyRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM policy you want to delete. For more information about
   * ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General Reference.
   */
  policyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyRequestSchema: Schema<DeletePolicyRequest> = s.object<DeletePolicyRequest>(
  {
    policyArn: s.string(),
    _keysMap: {
      policyArn: "PolicyArn",
    },
  },
  { additionalProperties: s.json() },
);
