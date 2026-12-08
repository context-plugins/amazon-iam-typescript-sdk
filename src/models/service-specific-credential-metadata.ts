import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIdentityAndAccessManagementServiceSpecificCredentialApiSchema,
  type StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi,
} from "./status-aws-identity-and-access-management-service-specific-credential-api.js";

export type ServiceSpecificCredentialMetadata = {
  /** The name of the IAM user associated with the service-specific credential. */
  userName: string;
  /**
   * The status of the service-specific credential. Active means that the key is valid for API
   * calls, while Inactive means it is not.
   */
  status: StatusAwsIdentityAndAccessManagementServiceSpecificCredentialApi;
  /** The generated user name for the service-specific credential. */
  serviceUserName?: string;
  /**
   * For Bedrock API keys and CloudWatch Logs API keys, this is the public portion of the credential
   * that includes the IAM user name and a suffix containing version and creation information.
   */
  serviceCredentialAlias?: string;
  /**
   * The date and time, in ISO 8601 date-time format, when the service-specific credential were
   * created.
   */
  createDate: Date;
  /**
   * The date and time when the service specific credential expires. This field is only present for
   * Bedrock API keys and CloudWatch Logs API keys that were created with an expiration period.
   */
  expirationDate?: Date;
  /** The unique identifier for the service-specific credential. */
  serviceSpecificCredentialId: string;
  /** The name of the service associated with the service-specific credential. */
  serviceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceSpecificCredentialMetadataSchema: Schema<ServiceSpecificCredentialMetadata> =
  s.object<ServiceSpecificCredentialMetadata>(
    {
      userName: s.string(),
      status: statusAwsIdentityAndAccessManagementServiceSpecificCredentialApiSchema,
      serviceUserName: s.optional(s.string()),
      serviceCredentialAlias: s.optional(s.string()),
      createDate: s.dateTime(),
      expirationDate: s.optional(s.dateTime()),
      serviceSpecificCredentialId: s.string(),
      serviceName: s.string(),
      _keysMap: {
        userName: "UserName",
        status: "Status",
        serviceUserName: "ServiceUserName",
        serviceCredentialAlias: "ServiceCredentialAlias",
        createDate: "CreateDate",
        expirationDate: "ExpirationDate",
        serviceSpecificCredentialId: "ServiceSpecificCredentialId",
        serviceName: "ServiceName",
      },
    },
    { additionalProperties: s.json() },
  );
