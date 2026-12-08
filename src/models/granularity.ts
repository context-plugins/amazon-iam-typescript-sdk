import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The level of detail that you want to generate. You can specify whether you want to generate
 * information about the last attempt to access services or actions. If you specify service-level
 * granularity, this operation generates only service data. If you specify action-level granularity,
 * it generates service and action data. If you don't include this optional parameter, the operation
 * generates service data.
 */
export const Granularity = {
  ServiceLevel: "SERVICE_LEVEL",
  ActionLevel: "ACTION_LEVEL",
} as const;
export type Granularity = (typeof Granularity)[keyof typeof Granularity] | (string & {});

export const granularitySchema: EnumSchema<Granularity> = s.enumOf<Granularity>(Granularity);
