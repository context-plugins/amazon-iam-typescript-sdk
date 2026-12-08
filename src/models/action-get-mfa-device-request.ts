import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetMfaDeviceRequest = {
  /** @default "GetMFADevice" */
  action?: "GetMFADevice";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO
   * security key ARNs.
   */
  serialNumber: string;
  /** The friendly name identifying the user. */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetMfaDeviceRequestSchema: Schema<ActionGetMfaDeviceRequest> =
  s.object<ActionGetMfaDeviceRequest>(
    {
      action: s.defaulted(s.literal("GetMFADevice"), "GetMFADevice"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serialNumber: s.string(),
      userName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        serialNumber: "SerialNumber",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
