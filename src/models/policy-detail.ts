import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyDetail = {
  /** The name of the policy. */
  policyName?: string;
  /** The policy document. */
  policyDocument?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDetailSchema: Schema<PolicyDetail> = s.object<PolicyDetail>(
  {
    policyName: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
    _keysMap: {
      policyName: "PolicyName",
      policyDocument: "PolicyDocument",
    },
  },
  { additionalProperties: s.json() },
);
