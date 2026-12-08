import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status to assign to the SSH public key. Active means that the key can be used for
 * authentication with an CodeCommit repository. Inactive means that the key cannot be used.
 */
export const StatusVariantJnmtou = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusVariantJnmtou =
  | (typeof StatusVariantJnmtou)[keyof typeof StatusVariantJnmtou]
  | (string & {});

export const statusVariantJnmtouSchema: EnumSchema<StatusVariantJnmtou> =
  s.enumOf<StatusVariantJnmtou>(StatusVariantJnmtou);
