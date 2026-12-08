import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MappingRule = {
  /** Specifier within a certificate field, such as CN, OU, or UID from the Subject field. */
  specifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mappingRuleSchema: Schema<MappingRule> = s.object<MappingRule>(
  {
    specifier: s.string(),
  },
  { additionalProperties: s.json() },
);
