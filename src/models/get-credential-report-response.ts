import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportFormatSchema, type ReportFormat } from "./report-format.js";

export type GetCredentialReportResponse = {
  /** Contains the credential report. The report is Base64-encoded. */
  content?: string;
  /** The format (MIME type) of the credential report. */
  reportFormat?: ReportFormat;
  /** The date and time when the credential report was created, in ISO 8601 date-time format. */
  generatedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCredentialReportResponseSchema: Schema<GetCredentialReportResponse> =
  s.object<GetCredentialReportResponse>(
    {
      content: s.optional(s.string()),
      reportFormat: s.optional(s.lazy(() => reportFormatSchema)),
      generatedTime: s.optional(s.dateTime()),
      _keysMap: {
        content: "Content",
        reportFormat: "ReportFormat",
        generatedTime: "GeneratedTime",
      },
    },
    { additionalProperties: s.json() },
  );
