import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorDetails = {
  /** Detailed information about the reason that the operation failed. */
  message: string;
  /** The error code associated with the operation failure. */
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailsSchema: Schema<ErrorDetails> = s.object<ErrorDetails>(
  {
    message: s.string(),
    code: s.string(),
    _keysMap: {
      message: "Message",
      code: "Code",
    },
  },
  { additionalProperties: s.json() },
);
