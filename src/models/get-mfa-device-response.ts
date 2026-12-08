import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMfaDeviceResponse = {
  /** The friendly name identifying the user. */
  userName?: string;
  /**
   * Serial number that uniquely identifies the MFA device. For this API, we only accept FIDO
   * security key ARNs.
   */
  serialNumber: string;
  /** The date that a specified user's MFA device was first enabled. */
  enableDate?: Date;
  /**
   * The certifications of a specified user's MFA device. We currently provide FIPS-140-2,
   * FIPS-140-3, and FIDO certification levels obtained from FIDO Alliance Metadata Service (MDS).
   */
  certifications?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMfaDeviceResponseSchema: Schema<GetMfaDeviceResponse> = s.object<GetMfaDeviceResponse>(
  {
    userName: s.optional(s.string()),
    serialNumber: s.string(),
    enableDate: s.optional(s.dateTime()),
    certifications: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      userName: "UserName",
      serialNumber: "SerialNumber",
      enableDate: "EnableDate",
      certifications: "Certifications",
    },
  },
  { additionalProperties: s.json() },
);
