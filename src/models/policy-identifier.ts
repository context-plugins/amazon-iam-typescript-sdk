import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inlinePolicyIdentifierTypeSchema,
  type InlinePolicyIdentifierType,
} from "./inline-policy-identifier-type.js";
import {
  policyTypePolicyIdentifierSchema,
  type PolicyTypePolicyIdentifier,
} from "./policy-type-policy-identifier.js";

/** Exactly one member is set. */
export type PolicyIdentifier = {
  /** The policy type to identify. All policies of the specified type are matched. */
  policyType?: PolicyTypePolicyIdentifier;
  /**
   * The Amazon Resource Name (ARN) of an Amazon Web Services managed policy or a customer managed
   * policy that is attached to an IAM user, group, or role. Wildcard characters are supported in
   * the resource name portion of the ARN to match multiple managed policies: use at most one *
   * (matches any sequence of characters, including none), and any number of ? (each matches exactly
   * one character). For more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon
   * Web Services General Reference.
   */
  policyArn?: string;
  inlinePolicyIdentifier?: InlinePolicyIdentifierType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyIdentifierSchema: Schema<PolicyIdentifier> = s.object<PolicyIdentifier>(
  {
    policyType: s.optional(s.lazy(() => policyTypePolicyIdentifierSchema)),
    policyArn: s.optional(s.string()),
    inlinePolicyIdentifier: s.optional(s.lazy(() => inlinePolicyIdentifierTypeSchema)),
    _keysMap: {
      policyType: "PolicyType",
      policyArn: "PolicyArn",
      inlinePolicyIdentifier: "InlinePolicyIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
