import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the access key. Active means that the key is valid for API calls, while Inactive
 * means it is not.
 */
export const Status = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
