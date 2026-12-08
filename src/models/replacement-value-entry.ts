import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplacementValueEntry = {
  /** The list of replacement values for the template parameter. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replacementValueEntrySchema: Schema<ReplacementValueEntry> = s.object<ReplacementValueEntry>(
  {
    values: s.array(s.string()),
    _keysMap: {
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
