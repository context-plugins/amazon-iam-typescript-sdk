import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableMfaDeviceRequest = {
  /** @default "EnableMFADevice" */
  action?: "EnableMFADevice";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user for whom you want to enable the MFA device. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  userName: string;
  /**
   * The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial
   * number is the device ARN. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: =,.@:/-
   */
  serialNumber: string;
  /**
   * An authentication code emitted by the device. The format for this parameter is a string of six
   * digits. Submit your request immediately after generating the authentication codes. If you
   * generate the codes and then wait too long to submit the request, the MFA device successfully
   * associates with the user but the MFA device becomes out of sync. This happens because
   * time-based one-time passwords (TOTP) expire after a short period of time. If this happens, you
   * can resync the device.
   */
  authenticationCode1: string;
  /**
   * A subsequent authentication code emitted by the device. The format for this parameter is a
   * string of six digits. Submit your request immediately after generating the authentication
   * codes. If you generate the codes and then wait too long to submit the request, the MFA device
   * successfully associates with the user but the MFA device becomes out of sync. This happens
   * because time-based one-time passwords (TOTP) expire after a short period of time. If this
   * happens, you can resync the device.
   */
  authenticationCode2: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableMfaDeviceRequestSchema: Schema<ActionEnableMfaDeviceRequest> =
  s.object<ActionEnableMfaDeviceRequest>(
    {
      action: s.defaulted(s.literal("EnableMFADevice"), "EnableMFADevice"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      serialNumber: s.string(),
      authenticationCode1: s.string(),
      authenticationCode2: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        serialNumber: "SerialNumber",
        authenticationCode1: "AuthenticationCode1",
        authenticationCode2: "AuthenticationCode2",
      },
    },
    { additionalProperties: s.json() },
  );
