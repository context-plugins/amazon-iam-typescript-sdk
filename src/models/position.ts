import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Position = {
  /** The line containing the specified position in the document. */
  line?: number;
  /** The column in the line containing the specified position in the document. */
  column?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionSchema: Schema<Position> = s.object<Position>(
  {
    line: s.optional(s.int()),
    column: s.optional(s.int()),
    _keysMap: {
      line: "Line",
      column: "Column",
    },
  },
  { additionalProperties: s.json() },
);
