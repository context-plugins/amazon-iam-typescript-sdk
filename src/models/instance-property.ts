import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceProperty = {
  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential
   * request.
   */
  seenAt?: string;
  /** A list of instanceProperty objects. */
  properties?: Record<string, string>;
  /** Indicates whether the temporary credential request was successful. */
  failed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instancePropertySchema: Schema<InstanceProperty> = s.object<InstanceProperty>(
  {
    seenAt: s.optional(s.string()),
    properties: s.optional(s.record(s.string(), s.string())),
    failed: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
