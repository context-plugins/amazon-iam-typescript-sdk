import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deletionTaskFailureReasonTypeSchema,
  type DeletionTaskFailureReasonType,
} from "./deletion-task-failure-reason-type.js";
import {
  statusAwsIdentityAndAccessManagementOperationsApiSchema,
  type StatusAwsIdentityAndAccessManagementOperationsApi,
} from "./status-aws-identity-and-access-management-operations-api.js";

export type GetServiceLinkedRoleDeletionStatusResponse = {
  /** The status of the deletion. */
  status: StatusAwsIdentityAndAccessManagementOperationsApi;
  reason?: DeletionTaskFailureReasonType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceLinkedRoleDeletionStatusResponseSchema: Schema<GetServiceLinkedRoleDeletionStatusResponse> =
  s.object<GetServiceLinkedRoleDeletionStatusResponse>(
    {
      status: statusAwsIdentityAndAccessManagementOperationsApiSchema,
      reason: s.optional(s.lazy(() => deletionTaskFailureReasonTypeSchema)),
      _keysMap: {
        status: "Status",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
