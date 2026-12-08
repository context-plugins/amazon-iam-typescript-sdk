import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Information about the state of the credential report. */
export const StateAwsIdentityAndAccessManagementOperationsApi = {
  Started: "STARTED",
  Inprogress: "INPROGRESS",
  Complete: "COMPLETE",
} as const;
export type StateAwsIdentityAndAccessManagementOperationsApi =
  | (typeof StateAwsIdentityAndAccessManagementOperationsApi)[keyof typeof StateAwsIdentityAndAccessManagementOperationsApi]
  | (string & {});

export const stateAwsIdentityAndAccessManagementOperationsApiSchema: EnumSchema<StateAwsIdentityAndAccessManagementOperationsApi> =
  s.enumOf<StateAwsIdentityAndAccessManagementOperationsApi>(
    StateAwsIdentityAndAccessManagementOperationsApi,
  );
