import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContextKeysForPolicyResponse = {
  /** The list of context keys that are referenced in the input policies. */
  contextKeyNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContextKeysForPolicyResponseSchema: Schema<GetContextKeysForPolicyResponse> =
  s.object<GetContextKeysForPolicyResponse>(
    {
      contextKeyNames: s.optional(s.array(s.string())),
      _keysMap: {
        contextKeyNames: "ContextKeyNames",
      },
    },
    { additionalProperties: s.json() },
  );
