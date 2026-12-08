import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the deletion. */
export const StatusAwsIdentityAndAccessManagementOperationsApi = {
  Succeeded: "SUCCEEDED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  NotStarted: "NOT_STARTED",
} as const;
export type StatusAwsIdentityAndAccessManagementOperationsApi =
  | (typeof StatusAwsIdentityAndAccessManagementOperationsApi)[keyof typeof StatusAwsIdentityAndAccessManagementOperationsApi]
  | (string & {});

export const statusAwsIdentityAndAccessManagementOperationsApiSchema: EnumSchema<StatusAwsIdentityAndAccessManagementOperationsApi> =
  s.enumOf<StatusAwsIdentityAndAccessManagementOperationsApi>(
    StatusAwsIdentityAndAccessManagementOperationsApi,
  );
