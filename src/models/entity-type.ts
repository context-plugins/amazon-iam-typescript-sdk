import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of entity (user or role) that used the policy to access the service to which the inline
 * policy is attached. This field is null for managed policies. For more information about these
 * policy types, see Managed policies and inline policies in the IAM User Guide.
 */
export const EntityType = {
  User: "USER",
  Role: "ROLE",
  Group: "GROUP",
} as const;
export type EntityType = (typeof EntityType)[keyof typeof EntityType] | (string & {});

export const entityTypeSchema: EnumSchema<EntityType> = s.enumOf<EntityType>(EntityType);
