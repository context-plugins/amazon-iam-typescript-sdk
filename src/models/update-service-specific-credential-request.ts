import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantFslomlSchema, type StatusVariantFsloml } from "./status-variant-fsloml.js";

export type UpdateServiceSpecificCredentialRequest = {
  /**
   * The name of the IAM user associated with the service-specific credential. If you do not specify
   * this value, then the operation assumes the user whose credentials are used to call the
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
  /** The status to be assigned to the service-specific credential. */
  status: StatusVariantFsloml;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateServiceSpecificCredentialRequestSchema: Schema<UpdateServiceSpecificCredentialRequest> =
  s.object<UpdateServiceSpecificCredentialRequest>(
    {
      userName: s.optional(s.string()),
      serviceSpecificCredentialId: s.string(),
      status: statusVariantFslomlSchema,
      _keysMap: {
        userName: "UserName",
        serviceSpecificCredentialId: "ServiceSpecificCredentialId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
