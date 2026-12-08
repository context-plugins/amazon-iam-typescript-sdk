import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResyncMfaDeviceRequest = {
  /**
   * The name of the user whose MFA device you want to resynchronize. This parameter allows (through
   * its regex pattern) a string of characters consisting of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * Serial number that uniquely identifies the MFA device. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  serialNumber: string;
  /**
   * An authentication code emitted by the device. The format for this parameter is a sequence of
   * six digits.
   */
  authenticationCode1: string;
  /**
   * A subsequent authentication code emitted by the device. The format for this parameter is a
   * sequence of six digits.
   */
  authenticationCode2: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resyncMfaDeviceRequestSchema: Schema<ResyncMfaDeviceRequest> = s.object<ResyncMfaDeviceRequest>(
  {
    userName: s.string(),
    serialNumber: s.string(),
    authenticationCode1: s.string(),
    authenticationCode2: s.string(),
    _keysMap: {
      userName: "UserName",
      serialNumber: "SerialNumber",
      authenticationCode1: "AuthenticationCode1",
      authenticationCode2: "AuthenticationCode2",
    },
  },
  { additionalProperties: s.json() },
);
