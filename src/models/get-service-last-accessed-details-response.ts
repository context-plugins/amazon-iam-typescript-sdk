import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import { serviceLastAccessedSchema, type ServiceLastAccessed } from "./service-last-accessed.js";

export type GetServiceLastAccessedDetailsResponse = {
  /** The status of the job. */
  jobStatus: JobStatus;
  /**
   * The type of job. Service jobs return information about when each service was last accessed.
   * Action jobs also include information about when tracked actions within the service were last
   * accessed.
   */
  jobType?: JobType;
  /** The date and time, in ISO 8601 date-time format, when the report job was created. */
  jobCreationDate: Date;
  /**
   * A ServiceLastAccessed object that contains details about the most recent attempt to access the
   * service.
   */
  servicesLastAccessed: ServiceLastAccessed[];
  /**
   * The date and time, in ISO 8601 date-time format, when the generated report job was completed or
   * failed. This field is null if the job is still in progress, as indicated by a job status value
   * of IN_PROGRESS.
   */
  jobCompletionDate: Date;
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
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServiceLastAccessedDetailsResponseSchema: Schema<GetServiceLastAccessedDetailsResponse> =
  s.object<GetServiceLastAccessedDetailsResponse>(
    {
      jobStatus: jobStatusSchema,
      jobType: s.optional(s.lazy(() => jobTypeSchema)),
      jobCreationDate: s.dateTime(),
      servicesLastAccessed: s.array(s.lazy(() => serviceLastAccessedSchema)),
      jobCompletionDate: s.dateTime(),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      error: s.optional(s.lazy(() => errorDetailsSchema)),
      _keysMap: {
        jobStatus: "JobStatus",
        jobType: "JobType",
        jobCreationDate: "JobCreationDate",
        servicesLastAccessed: "ServicesLastAccessed",
        jobCompletionDate: "JobCompletionDate",
        isTruncated: "IsTruncated",
        marker: "Marker",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
