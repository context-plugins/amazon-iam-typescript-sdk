import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSendDelegationTokenRequest = {
  /** @default "SendDelegationToken" */
  action?: "SendDelegationToken";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The unique identifier of the delegation request for which to send the token. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSendDelegationTokenRequestSchema: Schema<ActionSendDelegationTokenRequest> =
  s.object<ActionSendDelegationTokenRequest>(
    {
      action: s.defaulted(s.literal("SendDelegationToken"), "SendDelegationToken"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      delegationRequestId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        delegationRequestId: "DelegationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
