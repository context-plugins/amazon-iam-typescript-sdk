import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateServiceSpecificCredentialRequest = {
  /** @default "CreateServiceSpecificCredential" */
  action?: "CreateServiceSpecificCredential";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user that is to be associated with the credentials. The new
   * service-specific credentials have the same permissions as the associated user except that they
   * can be used only to access the specified service. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The name of the Amazon Web Services service that is to be associated with the credentials. The
   * service you specify here is the only service that can be accessed using these credentials.
   */
  serviceName: string;
  /**
   * The number of days until the service specific credential expires. This field is only valid for
   * services that support long-term API keys and must be a positive integer. When not specified,
   * the credential will not expire. To see which services support long-term API keys, refer to API
   * keys for Amazon Web Services services in the IAM User Guide.
   */
  credentialAgeDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateServiceSpecificCredentialRequestSchema: Schema<ActionCreateServiceSpecificCredentialRequest> =
  s.object<ActionCreateServiceSpecificCredentialRequest>(
    {
      action: s.defaulted(s.literal("CreateServiceSpecificCredential"), "CreateServiceSpecificCredential"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      serviceName: s.string(),
      credentialAgeDays: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        serviceName: "ServiceName",
        credentialAgeDays: "CredentialAgeDays",
      },
    },
    { additionalProperties: s.json() },
  );
