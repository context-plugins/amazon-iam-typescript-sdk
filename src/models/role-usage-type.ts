import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleUsageType = {
  /** The name of the Region where the service-linked role is being used. */
  region?: string;
  /** The name of the resource that is using the service-linked role. */
  resources?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleUsageTypeSchema: Schema<RoleUsageType> = s.object<RoleUsageType>(
  {
    region: s.optional(s.string()),
    resources: s.optional(s.array(s.string())),
    _keysMap: {
      region: "Region",
      resources: "Resources",
    },
  },
  { additionalProperties: s.json() },
);
