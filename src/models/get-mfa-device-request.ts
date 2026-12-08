import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMfaDeviceRequest = {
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

export const getMfaDeviceRequestSchema: Schema<GetMfaDeviceRequest> = s.object<GetMfaDeviceRequest>(
  {
    serialNumber: s.string(),
    userName: s.optional(s.string()),
    _keysMap: {
      serialNumber: "SerialNumber",
      userName: "UserName",
    },
  },
  { additionalProperties: s.json() },
);
