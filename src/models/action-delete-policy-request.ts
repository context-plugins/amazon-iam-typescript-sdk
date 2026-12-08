import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeletePolicyRequest = {
  /** @default "DeletePolicy" */
  action?: "DeletePolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the IAM policy you want to delete. For more information about
   * ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General Reference.
   */
  policyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeletePolicyRequestSchema: Schema<ActionDeletePolicyRequest> =
  s.object<ActionDeletePolicyRequest>(
    {
      action: s.defaulted(s.literal("DeletePolicy"), "DeletePolicy"),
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
