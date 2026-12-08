import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDelegationRequestRequest = {
  /** The unique identifier of the delegation request to retrieve. */
  delegationRequestId: string;
  /**
   * Specifies whether to perform a permission check for the delegation request. If set to true, the
   * GetDelegationRequest API call will start a permission check process. This process calculates
   * whether the caller has sufficient permissions to cover the asks from this delegation request.
   * Setting this parameter to true does not guarantee an answer in the response. See the
   * PermissionCheckStatus and the PermissionCheckResult response attributes for further details.
   */
  delegationPermissionCheck?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegationRequestRequestSchema: Schema<GetDelegationRequestRequest> =
  s.object<GetDelegationRequestRequest>(
    {
      delegationRequestId: s.string(),
      delegationPermissionCheck: s.optional(s.boolean()),
      _keysMap: {
        delegationRequestId: "DelegationRequestId",
        delegationPermissionCheck: "DelegationPermissionCheck",
      },
    },
    { additionalProperties: s.json() },
  );
