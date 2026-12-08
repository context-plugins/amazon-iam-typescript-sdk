import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDelegationRequestRequest = {
  /** The unique identifier of the delegation request to update. */
  delegationRequestId: string;
  /** Additional notes or comments to add to the delegation request. */
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDelegationRequestRequestSchema: Schema<UpdateDelegationRequestRequest> =
  s.object<UpdateDelegationRequestRequest>(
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
