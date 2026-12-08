import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptDelegationRequestRequest = {
  /** The unique identifier of the delegation request to accept. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptDelegationRequestRequestSchema: Schema<AcceptDelegationRequestRequest> =
  s.object<AcceptDelegationRequestRequest>(
    {
      delegationRequestId: s.string(),
      _keysMap: {
        delegationRequestId: "DelegationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
