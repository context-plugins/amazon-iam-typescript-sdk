import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateDelegationRequestRequest = {
  /** @default "UpdateDelegationRequest" */
  action?: "UpdateDelegationRequest";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The unique identifier of the delegation request to update. */
  delegationRequestId: string;
  /** Additional notes or comments to add to the delegation request. */
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateDelegationRequestRequestSchema: Schema<ActionUpdateDelegationRequestRequest> =
  s.object<ActionUpdateDelegationRequestRequest>(
    {
      action: s.defaulted(s.literal("UpdateDelegationRequest"), "UpdateDelegationRequest"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      delegationRequestId: s.string(),
      notes: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        delegationRequestId: "DelegationRequestId",
        notes: "Notes",
      },
    },
    { additionalProperties: s.json() },
  );
