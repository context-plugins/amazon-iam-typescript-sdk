import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAwsIdentityAndAccessManagementOperationsApiSchema,
  type StateAwsIdentityAndAccessManagementOperationsApi,
} from "./state-aws-identity-and-access-management-operations-api.js";

export type GenerateCredentialReportResponse = {
  /** Information about the state of the credential report. */
  state?: StateAwsIdentityAndAccessManagementOperationsApi;
  /** Information about the credential report. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateCredentialReportResponseSchema: Schema<GenerateCredentialReportResponse> =
  s.object<GenerateCredentialReportResponse>(
    {
      state: s.optional(s.lazy(() => stateAwsIdentityAndAccessManagementOperationsApiSchema)),
      description: s.optional(s.string()),
      _keysMap: {
        state: "State",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
