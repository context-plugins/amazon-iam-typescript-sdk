import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecodeAuthorizationMessageResponse = {
  /** The API returns a response with the decoded message. */
  decodedMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decodeAuthorizationMessageResponseSchema: Schema<DecodeAuthorizationMessageResponse> =
  s.object<DecodeAuthorizationMessageResponse>(
    {
      decodedMessage: s.optional(s.string()),
      _keysMap: {
        decodedMessage: "DecodedMessage",
      },
    },
    { additionalProperties: s.json() },
  );
