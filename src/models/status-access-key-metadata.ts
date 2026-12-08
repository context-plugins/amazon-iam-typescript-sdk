import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the access key. Active means that the key is valid for API calls; Inactive means it
 * is not.
 */
export const StatusAccessKeyMetadata = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusAccessKeyMetadata =
  | (typeof StatusAccessKeyMetadata)[keyof typeof StatusAccessKeyMetadata]
  | (string & {});

export const statusAccessKeyMetadataSchema: EnumSchema<StatusAccessKeyMetadata> =
  s.enumOf<StatusAccessKeyMetadata>(StatusAccessKeyMetadata);
