import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAccountPropertiesRequest = {
  /**
   * A map of property key-value pairs to set. All keys must belong to the same namespace. Each key
   * uses the format Namespace/PropertyName. The key must contain exactly one / separating the
   * namespace from the property name, and cannot start or end with /. The service validates each
   * value based on the property key's expected type. For example, boolean properties expect true or
   * false.
   */
  properties: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountPropertiesRequestSchema: Schema<PutAccountPropertiesRequest> =
  s.object<PutAccountPropertiesRequest>(
    {
      properties: s.record(s.string(), s.string()),
      _keysMap: {
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
