import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * The key name that can be used to look up or retrieve the associated value. For example,
   * Department or Cost Center are common choices.
   */
  key: string;
  /**
   * The value associated with this tag. For example, tags with a key name of Department could have
   * values such as Human Resources, Accounting, and Support. Tags with a key name of Cost Center
   * might have values that consist of the number associated with the different cost centers in your
   * company. Typically, many resources have tags with the same key name but with different values.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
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
