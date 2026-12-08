import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the service-specific credential. Active means that the key is valid for API calls,
 * while Inactive means it is not.
 */
export const StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi =
  | (typeof StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi)[keyof typeof StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi]
  | (string & {});

export const statusAwsIdentityAndAccessManagementServiceSpecificCredentialApiSchema: EnumSchema<StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi> =
  s.enumOf<StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi>(
    StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi,
  );
