import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceDataSchema, type SourceData } from "./source-data.js";

export type Source = {
  /** The type of the trust anchor. */
  sourceType?: string;
  /** Exactly one member is set. */
  sourceData?: SourceData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    sourceType: s.optional(s.string()),
    sourceData: s.optional(s.lazy(() => sourceDataSchema)),
  },
  { additionalProperties: s.json() },
);
