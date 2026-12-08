import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RolesanywhereTag = {
  /** The tag key. */
  key: string;
  /** The tag value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rolesanywhereTagSchema: Schema<RolesanywhereTag> = s.object<RolesanywhereTag>(
  {
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
