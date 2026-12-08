import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegationRequestSchema, type DelegationRequest } from "./delegation-request.js";
import { permissionCheckResultSchema, type PermissionCheckResult } from "./permission-check-result.js";
import { permissionCheckStatusSchema, type PermissionCheckStatus } from "./permission-check-status.js";

export type GetDelegationRequestResponse = {
  delegationRequest?: DelegationRequest;
  /**
   * The status of the permission check for the delegation request. This value indicates the status
   * of the process to check whether the caller has sufficient permissions to cover the requested
   * actions in the delegation request. Since this is an asynchronous process, there are three
   * potential values: IN_PROGRESS : The permission check process has started. COMPLETED : The
   * permission check process has completed. The PermissionCheckResult will include the result.
   * FAILED : The permission check process has failed.
   */
  permissionCheckStatus?: PermissionCheckStatus;
  /**
   * The result of the permission check, indicating whether the caller has sufficient permissions to
   * cover the requested permissions. This is an approximate result. ALLOWED : The caller has
   * sufficient permissions cover all the requested permissions. DENIED : The caller does not have
   * sufficient permissions to cover all the requested permissions. UNSURE : It is not possible to
   * determine whether the caller has all the permissions needed. This output is most likely for
   * cases when the caller has permissions with conditions.
   */
  permissionCheckResult?: PermissionCheckResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegationRequestResponseSchema: Schema<GetDelegationRequestResponse> =
  s.object<GetDelegationRequestResponse>(
    {
      delegationRequest: s.optional(s.lazy(() => delegationRequestSchema)),
      permissionCheckStatus: s.optional(s.lazy(() => permissionCheckStatusSchema)),
      permissionCheckResult: s.optional(s.lazy(() => permissionCheckResultSchema)),
      _keysMap: {
        delegationRequest: "DelegationRequest",
        permissionCheckStatus: "PermissionCheckStatus",
        permissionCheckResult: "PermissionCheckResult",
      },
    },
    { additionalProperties: s.json() },
  );
