import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status you want to assign to the certificate. Active means that the certificate can be used
 * for programmatic calls to Amazon Web Services Inactive means that the certificate cannot be used.
 */
export const StatusVariantTpbctm = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusVariantTpbctm =
  | (typeof StatusVariantTpbctm)[keyof typeof StatusVariantTpbctm]
  | (string & {});

export const statusVariantTpbctmSchema: EnumSchema<StatusVariantTpbctm> =
  s.enumOf<StatusVariantTpbctm>(StatusVariantTpbctm);
