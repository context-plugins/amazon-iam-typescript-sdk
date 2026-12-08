import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeatureDisabledException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featureDisabledExceptionSchema: Schema<FeatureDisabledException> =
  s.object<FeatureDisabledException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
