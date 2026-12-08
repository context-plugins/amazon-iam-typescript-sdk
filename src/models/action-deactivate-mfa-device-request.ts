import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeactivateMfaDeviceRequest = {
  /** @default "DeactivateMFADevice" */
  action?: "DeactivateMFADevice";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user whose MFA device you want to deactivate. This parameter is optional. If no
   * user name is included, it defaults to the principal making the request. When you make this
   * request with root user credentials, you must use an AssumeRoot session to omit the user name.
   * This parameter allows (through its regex pattern) a string of characters consisting of upper
   * and lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  userName?: string;
  /**
   * The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial
   * number is the device ARN. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: =,.@:/-
   */
  serialNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeactivateMfaDeviceRequestSchema: Schema<ActionDeactivateMfaDeviceRequest> =
  s.object<ActionDeactivateMfaDeviceRequest>(
    {
      action: s.defaulted(s.literal("DeactivateMFADevice"), "DeactivateMFADevice"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      serialNumber: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        serialNumber: "SerialNumber",
      },
    },
    { additionalProperties: s.json() },
  );
