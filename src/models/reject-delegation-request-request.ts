import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectDelegationRequestRequest = {
  /** The unique identifier of the delegation request to reject. */
  delegationRequestId: string;
  /** Optional notes explaining the reason for rejecting the delegation request. */
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectDelegationRequestRequestSchema: Schema<RejectDelegationRequestRequest> =
  s.object<RejectDelegationRequestRequest>(
    {
      delegationRequestId: s.string(),
      notes: s.optional(s.string()),
      _keysMap: {
        delegationRequestId: "DelegationRequestId",
        notes: "Notes",
      },
    },
    { additionalProperties: s.json() },
  );
