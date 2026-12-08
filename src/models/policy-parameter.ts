import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type PolicyParameter = {
  /** The name of the policy parameter. */
  name?: string;
  /** The allowed values for the policy parameter. */
  values?: string[];
  /** The data type of the policy parameter value. */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyParameterSchema: Schema<PolicyParameter> = s.object<PolicyParameter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    type: s.optional(s.lazy(() => typeSchema)),
    _keysMap: {
      name: "Name",
      values: "Values",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
