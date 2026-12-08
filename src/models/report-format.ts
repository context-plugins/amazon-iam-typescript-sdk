import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format (MIME type) of the credential report. */
export const ReportFormat = {
  TextCsv: "text/csv",
} as const;
export type ReportFormat = (typeof ReportFormat)[keyof typeof ReportFormat] | (string & {});

export const reportFormatSchema: EnumSchema<ReportFormat> = s.enumOf<ReportFormat>(ReportFormat);
