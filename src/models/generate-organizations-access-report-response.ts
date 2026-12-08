import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateOrganizationsAccessReportResponse = {
  /** The job identifier that you can use in the GetOrganizationsAccessReport operation. */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateOrganizationsAccessReportResponseSchema: Schema<GenerateOrganizationsAccessReportResponse> =
  s.object<GenerateOrganizationsAccessReportResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "JobId",
      },
    },
    { additionalProperties: s.json() },
  );
