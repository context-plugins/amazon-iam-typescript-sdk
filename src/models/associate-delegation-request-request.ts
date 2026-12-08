import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateDelegationRequestRequest = {
  /** The unique identifier of the delegation request to associate. */
  delegationRequestId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateDelegationRequestRequestSchema: Schema<AssociateDelegationRequestRequest> =
  s.object<AssociateDelegationRequestRequest>(
    {
      delegationRequestId: s.string(),
      _keysMap: {
        delegationRequestId: "DelegationRequestId",
      },
    },
    { additionalProperties: s.json() },
  );
