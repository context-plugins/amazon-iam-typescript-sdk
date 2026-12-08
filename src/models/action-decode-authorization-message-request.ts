import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDecodeAuthorizationMessageRequest = {
  /** @default "DecodeAuthorizationMessage" */
  action?: "DecodeAuthorizationMessage";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /** The encoded message that was returned with the response. */
  encodedMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDecodeAuthorizationMessageRequestSchema: Schema<ActionDecodeAuthorizationMessageRequest> =
  s.object<ActionDecodeAuthorizationMessageRequest>(
    {
      action: s.defaulted(s.literal("DecodeAuthorizationMessage"), "DecodeAuthorizationMessage"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      encodedMessage: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        encodedMessage: "EncodedMessage",
      },
    },
    { additionalProperties: s.json() },
  );
