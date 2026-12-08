import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccountPropertiesResponse = {
  /** A map of account property key-value pairs. Keys are in the format Namespace/PropertyName. */
  properties?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountPropertiesResponseSchema: Schema<GetAccountPropertiesResponse> =
  s.object<GetAccountPropertiesResponse>(
    {
      properties: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
