import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleLastUsed = {
  /**
   * The date and time, in ISO 8601 date-time format that the role was last used. This field is null
   * if the role has not been used within the IAM tracking period. For more information about the
   * tracking period, see Regions where data is tracked in the IAM User Guide.
   */
  lastUsedDate?: Date;
  /** The name of the Amazon Web Services Region in which the role was last used. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleLastUsedSchema: Schema<RoleLastUsed> = s.object<RoleLastUsed>(
  {
    lastUsedDate: s.optional(s.dateTime()),
    region: s.optional(s.string()),
    _keysMap: {
      lastUsedDate: "LastUsedDate",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
