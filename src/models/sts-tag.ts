import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StsTag = {
  /**
   * The key for a session tag. You can pass up to 50 session tags. The plain text session tag keys
   * can’t exceed 128 characters. For these and additional limits, see IAM and STS Character Limits
   * in the IAM User Guide.
   */
  key: string;
  /**
   * The value for a session tag. You can pass up to 50 session tags. The plain text session tag
   * values can’t exceed 256 characters. For these and additional limits, see IAM and STS Character
   * Limits in the IAM User Guide.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stsTagSchema: Schema<StsTag> = s.object<StsTag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
