import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";
import { userSchema, type User } from "./user.js";

export type VirtualMfaDevice = {
  /** The serial number associated with VirtualMFADevice. */
  serialNumber: string;
  /** The base32 seed defined as specified in RFC3548. The Base32StringSeed is base32-encoded. */
  base32StringSeed?: string;
  /**
   * A QR code PNG image that encodes
   * otpauth://totp/$virtualMFADeviceName@$AccountName?secret=$Base32String where
   * $virtualMFADeviceName is one of the create call arguments. AccountName is the user name if set
   * (otherwise, the account ID otherwise), and Base32String is the seed in base32 format. The
   * Base32String value is base64-encoded.
   */
  qrCodePng?: string;
  user?: User;
  /** The date and time on which the virtual MFA device was enabled. */
  enableDate?: Date;
  /**
   * A list of tags that are attached to the virtual MFA device. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const virtualMfaDeviceSchema: Schema<VirtualMfaDevice> = s.object<VirtualMfaDevice>(
  {
    serialNumber: s.string(),
    base32StringSeed: s.optional(s.string()),
    qrCodePng: s.optional(s.string()),
    user: s.optional(s.lazy(() => userSchema)),
    enableDate: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      serialNumber: "SerialNumber",
      base32StringSeed: "Base32StringSeed",
      qrCodePng: "QRCodePNG",
      user: "User",
      enableDate: "EnableDate",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
