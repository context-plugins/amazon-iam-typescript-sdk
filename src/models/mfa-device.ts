import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MfaDevice = {
  /** The user with whom the MFA device is associated. */
  userName: string;
  /**
   * The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial
   * number is the device ARN.
   */
  serialNumber: string;
  /** The date when the MFA device was enabled for the user. */
  enableDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mfaDeviceSchema: Schema<MfaDevice> = s.object<MfaDevice>(
  {
    userName: s.string(),
    serialNumber: s.string(),
    enableDate: s.dateTime(),
    _keysMap: {
      userName: "UserName",
      serialNumber: "SerialNumber",
      enableDate: "EnableDate",
    },
  },
  { additionalProperties: s.json() },
);
