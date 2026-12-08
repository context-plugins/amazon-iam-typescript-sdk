import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVirtualMfaDeviceRequest = {
  /**
   * The serial number that uniquely identifies the MFA device. For virtual MFA devices, the serial
   * number is the same as the ARN. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: =,.@:/-
   */
  serialNumber: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVirtualMfaDeviceRequestSchema: Schema<DeleteVirtualMfaDeviceRequest> =
  s.object<DeleteVirtualMfaDeviceRequest>(
    {
      serialNumber: s.string(),
      _keysMap: {
        serialNumber: "SerialNumber",
      },
    },
    { additionalProperties: s.json() },
  );
