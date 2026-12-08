import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InlinePolicy = {
  /** The name of the inline policy. */
  policyName: string;
  /** The inline policy document. */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlinePolicySchema: Schema<InlinePolicy> = s.object<InlinePolicy>(
  {
    policyName: s.string(),
    policyDocument: s.string(),
    _keysMap: {
      policyName: "PolicyName",
      policyDocument: "PolicyDocument",
    },
  },
  { additionalProperties: s.json() },
);
