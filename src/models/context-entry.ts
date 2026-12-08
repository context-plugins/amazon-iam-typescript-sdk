import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contextKeyTypeSchema, type ContextKeyType } from "./context-key-type.js";

export type ContextEntry = {
  /**
   * The full name of a condition context key, including the service prefix. For example,
   * aws:SourceIp or s3:VersionId.
   */
  contextKeyName?: string;
  /**
   * The value (or values, if the condition context key supports multiple values) to provide to the
   * simulation when the key is referenced by a Condition element in an input policy.
   */
  contextKeyValues?: string[];
  /** The data type of the value (or values) specified in the ContextKeyValues parameter. */
  contextKeyType?: ContextKeyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contextEntrySchema: Schema<ContextEntry> = s.object<ContextEntry>(
  {
    contextKeyName: s.optional(s.string()),
    contextKeyValues: s.optional(s.array(s.string())),
    contextKeyType: s.optional(s.lazy(() => contextKeyTypeSchema)),
    _keysMap: {
      contextKeyName: "ContextKeyName",
      contextKeyValues: "ContextKeyValues",
      contextKeyType: "ContextKeyType",
    },
  },
  { additionalProperties: s.json() },
);
