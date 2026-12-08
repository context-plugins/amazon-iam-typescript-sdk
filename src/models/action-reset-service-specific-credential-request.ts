import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionResetServiceSpecificCredentialRequest = {
  /** @default "ResetServiceSpecificCredential" */
  action?: "ResetServiceSpecificCredential";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user associated with the service-specific credential. If this value is not
   * specified, then the operation assumes the user whose credentials are used to call the
   * operation. This parameter allows (through its regex pattern) a string of characters consisting
   * of upper and lowercase alphanumeric characters with no spaces. You can also include any of the
   * following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The unique identifier of the service-specific credential. This parameter allows (through its
   * regex pattern) a string of characters that can consist of any upper or lowercased letter or
   * digit.
   */
  serviceSpecificCredentialId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionResetServiceSpecificCredentialRequestSchema: Schema<ActionResetServiceSpecificCredentialRequest> =
  s.object<ActionResetServiceSpecificCredentialRequest>(
    {
      action: s.defaulted(s.literal("ResetServiceSpecificCredential"), "ResetServiceSpecificCredential"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      serviceSpecificCredentialId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        serviceSpecificCredentialId: "ServiceSpecificCredentialId",
      },
    },
    { additionalProperties: s.json() },
  );
