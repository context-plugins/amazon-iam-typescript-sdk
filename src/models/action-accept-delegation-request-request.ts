import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAcceptDelegationRequestRequest = {
  /** @default "AcceptDelegationRequest" */
  action?: "AcceptDelegationRequest";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The unique identifier of the delegation request to accept. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAcceptDelegationRequestRequestSchema: Schema<ActionAcceptDelegationRequestRequest> =
  s.object<ActionAcceptDelegationRequestRequest>(
    {
      action: s.defaulted(s.literal("AcceptDelegationRequest"), "AcceptDelegationRequest"),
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
