import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteVirtualMfaDeviceRequest = {
  /** @default "DeleteVirtualMFADevice" */
  action?: "DeleteVirtualMFADevice";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionDeleteVirtualMfaDeviceRequestSchema: Schema<ActionDeleteVirtualMfaDeviceRequest> =
  s.object<ActionDeleteVirtualMfaDeviceRequest>(
    {
      action: s.defaulted(s.literal("DeleteVirtualMFADevice"), "DeleteVirtualMFADevice"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serialNumber: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        serialNumber: "SerialNumber",
      },
    },
    { additionalProperties: s.json() },
  );
