import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DecodeAuthorizationMessageRequest = {
  /** The encoded message that was returned with the response. */
  encodedMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decodeAuthorizationMessageRequestSchema: Schema<DecodeAuthorizationMessageRequest> =
  s.object<DecodeAuthorizationMessageRequest>(
    {
      encodedMessage: s.string(),
      _keysMap: {
        encodedMessage: "EncodedMessage",
      },
    },
    { additionalProperties: s.json() },
  );
