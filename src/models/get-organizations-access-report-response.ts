import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessDetailSchema, type AccessDetail } from "./access-detail.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type GetOrganizationsAccessReportResponse = {
  /** The status of the job. */
  jobStatus: JobStatus;
  /** The date and time, in ISO 8601 date-time format, when the report job was created. */
  jobCreationDate: Date;
  /**
   * The date and time, in ISO 8601 date-time format, when the generated report job was completed or
   * failed. This field is null if the job is still in progress, as indicated by a job status value
   * of IN_PROGRESS.
   */
  jobCompletionDate?: Date;
  /** The number of services that the applicable SCPs allow account principals to access. */
  numberOfServicesAccessible?: number;
  /** The number of services that account principals are allowed but did not attempt to access. */
  numberOfServicesNotAccessed?: number;
  /** An object that contains details about the most recent attempt to access the service. */
  accessDetails?: AccessDetail[];
  /**
   * A flag that indicates whether there are more items to return. If your results were truncated,
   * you can make a subsequent pagination request using the Marker request parameter to retrieve
   * more items. Note that IAM might return fewer than the MaxItems number of results even when
   * there are more results available. We recommend that you check IsTruncated after every call to
   * ensure that you receive all your results.
   */
  isTruncated?: boolean;
  /**
   * When IsTruncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent pagination request.
   */
  marker?: string;
  errorDetails?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOrganizationsAccessReportResponseSchema: Schema<GetOrganizationsAccessReportResponse> =
  s.object<GetOrganizationsAccessReportResponse>(
    {
      jobStatus: jobStatusSchema,
      jobCreationDate: s.dateTime(),
      jobCompletionDate: s.optional(s.dateTime()),
      numberOfServicesAccessible: s.optional(s.int()),
      numberOfServicesNotAccessed: s.optional(s.int()),
      accessDetails: s.optional(s.array(s.lazy(() => accessDetailSchema))),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      errorDetails: s.optional(s.lazy(() => errorDetailsSchema)),
      _keysMap: {
        jobStatus: "JobStatus",
        jobCreationDate: "JobCreationDate",
        jobCompletionDate: "JobCompletionDate",
        numberOfServicesAccessible: "NumberOfServicesAccessible",
        numberOfServicesNotAccessed: "NumberOfServicesNotAccessed",
        accessDetails: "AccessDetails",
        isTruncated: "IsTruncated",
        marker: "Marker",
        errorDetails: "ErrorDetails",
      },
    },
    { additionalProperties: s.json() },
  );
