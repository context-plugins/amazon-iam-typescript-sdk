import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendDelegationTokenRequest = {
  /** The unique identifier of the delegation request for which to send the token. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendDelegationTokenRequestSchema: Schema<SendDelegationTokenRequest> =
  s.object<SendDelegationTokenRequest>(
    {
      delegationRequestId: s.string(),
      _keysMap: {
        delegationRequestId: "DelegationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
