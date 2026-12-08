import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachedPolicy = {
  /** The friendly name of the attached policy. */
  policyName?: string;
  policyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedPolicySchema: Schema<AttachedPolicy> = s.object<AttachedPolicy>(
  {
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
    _keysMap: {
      policyName: "PolicyName",
      policyArn: "PolicyArn",
    },
  },
  { additionalProperties: s.json() },
);
