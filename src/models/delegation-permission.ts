import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyParameterSchema, type PolicyParameter } from "./policy-parameter.js";

export type DelegationPermission = {
  /**
   * This ARN maps to a pre-registered policy content for this partner. See the partner onboarding
   * documentation to understand how to create a delegation template.
   */
  policyTemplateArn?: string;
  /**
   * A list of policy parameters that define the scope and constraints of the delegated permissions.
   */
  parameters?: PolicyParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegationPermissionSchema: Schema<DelegationPermission> = s.object<DelegationPermission>(
  {
    policyTemplateArn: s.optional(s.string()),
    parameters: s.optional(s.array(s.lazy(() => policyParameterSchema))),
    _keysMap: {
      policyTemplateArn: "PolicyTemplateArn",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);
