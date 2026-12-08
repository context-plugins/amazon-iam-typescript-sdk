import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyDescriptorType = {
  /**
   * The Amazon Resource Name (ARN) of the IAM managed policy to use as a session policy for the
   * role. For more information about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services
   * Service Namespaces in the Amazon Web Services General Reference.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDescriptorTypeSchema: Schema<PolicyDescriptorType> = s.object<PolicyDescriptorType>(
  {
    arn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
