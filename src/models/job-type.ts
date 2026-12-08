import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of job. Service jobs return information about when each service was last accessed.
 * Action jobs also include information about when tracked actions within the service were last
 * accessed.
 */
export const JobType = {
  ServiceLevel: "SERVICE_LEVEL",
  ActionLevel: "ACTION_LEVEL",
} as const;
export type JobType = (typeof JobType)[keyof typeof JobType] | (string & {});

export const jobTypeSchema: EnumSchema<JobType> = s.enumOf<JobType>(JobType);
