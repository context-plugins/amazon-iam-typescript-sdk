import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Filter = {
  User: "User",
  Role: "Role",
  Group: "Group",
  LocalManagedPolicy: "LocalManagedPolicy",
  AwsManagedPolicy: "AWSManagedPolicy",
} as const;
export type Filter = (typeof Filter)[keyof typeof Filter] | (string & {});

export const filterSchema: EnumSchema<Filter> = s.enumOf<Filter>(Filter);
