import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The entity type to use for filtering the results. For example, when EntityFilter is Role, only
 * the roles that are attached to the specified policy are returned. This parameter is optional. If
 * it is not included, all attached entities (users, groups, and roles) are returned. The argument
 * for this parameter must be one of the valid values listed below.
 */
export const EntityFilter = {
  User: "User",
  Role: "Role",
  Group: "Group",
  LocalManagedPolicy: "LocalManagedPolicy",
  AwsManagedPolicy: "AWSManagedPolicy",
} as const;
export type EntityFilter = (typeof EntityFilter)[keyof typeof EntityFilter] | (string & {});

export const entityFilterSchema: EnumSchema<EntityFilter> = s.enumOf<EntityFilter>(EntityFilter);
