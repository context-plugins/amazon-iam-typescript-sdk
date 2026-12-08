import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";

export type PolicyGrantingServiceAccess = {
  /** The policy name. */
  policyName: string;
  /**
   * The policy type. For more information about these policy types, see Managed policies and inline
   * policies in the IAM User Guide.
   */
  policyType: PolicyType;
  policyArn?: string;
  /**
   * The type of entity (user or role) that used the policy to access the service to which the
   * inline policy is attached. This field is null for managed policies. For more information about
   * these policy types, see Managed policies and inline policies in the IAM User Guide.
   */
  entityType?: EntityType;
  /**
   * The name of the entity (user or role) to which the inline policy is attached. This field is
   * null for managed policies. For more information about these policy types, see Managed policies
   * and inline policies in the IAM User Guide.
   */
  entityName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGrantingServiceAccessSchema: Schema<PolicyGrantingServiceAccess> =
  s.object<PolicyGrantingServiceAccess>(
    {
      policyName: s.string(),
      policyType: policyTypeSchema,
      policyArn: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypeSchema)),
      entityName: s.optional(s.string()),
      _keysMap: {
        policyName: "PolicyName",
        policyType: "PolicyType",
        policyArn: "PolicyArn",
        entityType: "EntityType",
        entityName: "EntityName",
      },
    },
    { additionalProperties: s.json() },
  );
