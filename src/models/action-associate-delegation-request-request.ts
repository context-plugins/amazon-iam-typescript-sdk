import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateDelegationRequestRequest = {
  /** @default "AssociateDelegationRequest" */
  action?: "AssociateDelegationRequest";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The unique identifier of the delegation request to associate. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateDelegationRequestRequestSchema: Schema<ActionAssociateDelegationRequestRequest> =
  s.object<ActionAssociateDelegationRequestRequest>(
    {
      action: s.defaulted(s.literal("AssociateDelegationRequest"), "AssociateDelegationRequest"),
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
