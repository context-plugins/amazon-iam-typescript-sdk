import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * State of summary generation. This generation process is asynchronous and this attribute indicates
 * the state of the generation process.
 */
export const SummaryState = {
  Available: "AVAILABLE",
  NotAvailable: "NOT_AVAILABLE",
  NotSupported: "NOT_SUPPORTED",
  Failed: "FAILED",
} as const;
export type SummaryState = (typeof SummaryState)[keyof typeof SummaryState] | (string & {});

export const summaryStateSchema: EnumSchema<SummaryState> = s.enumOf<SummaryState>(SummaryState);
