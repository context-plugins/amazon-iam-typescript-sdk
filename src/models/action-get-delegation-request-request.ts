import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetDelegationRequestRequest = {
  /** @default "GetDelegationRequest" */
  action?: "GetDelegationRequest";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionGetDelegationRequestRequestSchema: Schema<ActionGetDelegationRequestRequest> =
  s.object<ActionGetDelegationRequestRequest>(
    {
      action: s.defaulted(s.literal("GetDelegationRequest"), "GetDelegationRequest"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      delegationRequestId: s.string(),
      delegationPermissionCheck: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        delegationRequestId: "DelegationRequestId",
        delegationPermissionCheck: "DelegationPermissionCheck",
      },
    },
    { additionalProperties: s.json() },
  );
