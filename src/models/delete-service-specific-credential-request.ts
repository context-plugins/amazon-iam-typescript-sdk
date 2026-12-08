import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceSpecificCredentialRequest = {
  /**
   * The name of the IAM user associated with the service-specific credential. If this value is not
   * specified, then the operation assumes the user whose credentials are used to call the
   * operation. This parameter allows (through its regex pattern) a string of characters consisting
   * of upper and lowercase alphanumeric characters with no spaces. You can also include any of the
   * following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The unique identifier of the service-specific credential. You can get this value by calling
   * ListServiceSpecificCredentials. This parameter allows (through its regex pattern) a string of
   * characters that can consist of any upper or lowercased letter or digit.
   */
  serviceSpecificCredentialId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceSpecificCredentialRequestSchema: Schema<DeleteServiceSpecificCredentialRequest> =
  s.object<DeleteServiceSpecificCredentialRequest>(
    {
      userName: s.optional(s.string()),
      serviceSpecificCredentialId: s.string(),
      _keysMap: {
        userName: "UserName",
        serviceSpecificCredentialId: "ServiceSpecificCredentialId",
      },
    },
    { additionalProperties: s.json() },
  );
