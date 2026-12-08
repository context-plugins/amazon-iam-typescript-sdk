import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status you want to assign to the secret access key. Active means that the key can be used for
 * programmatic calls to Amazon Web Services, while Inactive means that the key cannot be used.
 */
export const StatusVariantAkjshq = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusVariantAkjshq =
  | (typeof StatusVariantAkjshq)[keyof typeof StatusVariantAkjshq]
  | (string & {});

export const statusVariantAkjshqSchema: EnumSchema<StatusVariantAkjshq> =
  s.enumOf<StatusVariantAkjshq>(StatusVariantAkjshq);
