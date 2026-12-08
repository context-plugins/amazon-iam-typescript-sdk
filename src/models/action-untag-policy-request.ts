import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagPolicyRequest = {
  /** @default "UntagPolicy" */
  action?: "UntagPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of the IAM customer managed policy from which you want to remove tags. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  policyArn: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified policy.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagPolicyRequestSchema: Schema<ActionUntagPolicyRequest> =
  s.object<ActionUntagPolicyRequest>(
    {
      action: s.defaulted(s.literal("UntagPolicy"), "UntagPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policyArn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyArn: "PolicyArn",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
