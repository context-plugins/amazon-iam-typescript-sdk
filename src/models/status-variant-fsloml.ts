import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to be assigned to the service-specific credential. */
export const StatusVariantFsloml = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusVariantFsloml =
  | (typeof StatusVariantFsloml)[keyof typeof StatusVariantFsloml]
  | (string & {});

export const statusVariantFslomlSchema: EnumSchema<StatusVariantFsloml> =
  s.enumOf<StatusVariantFsloml>(StatusVariantFsloml);
