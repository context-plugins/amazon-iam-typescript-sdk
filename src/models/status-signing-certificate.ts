import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the signing certificate. Active means that the key is valid for API calls, while
 * Inactive means it is not.
 */
export const StatusSigningCertificate = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusSigningCertificate =
  | (typeof StatusSigningCertificate)[keyof typeof StatusSigningCertificate]
  | (string & {});

export const statusSigningCertificateSchema: EnumSchema<StatusSigningCertificate> =
  s.enumOf<StatusSigningCertificate>(StatusSigningCertificate);
