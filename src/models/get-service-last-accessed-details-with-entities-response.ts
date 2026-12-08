import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityDetailsSchema, type EntityDetails } from "./entity-details.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type GetServiceLastAccessedDetailsWithEntitiesResponse = {
  /** The status of the job. */
  jobStatus: JobStatus;
  /** The date and time, in ISO 8601 date-time format, when the report job was created. */
  jobCreationDate: Date;
  /**
   * The date and time, in ISO 8601 date-time format, when the generated report job was completed or
   * failed. This field is null if the job is still in progress, as indicated by a job status value
   * of IN_PROGRESS.
   */
  jobCompletionDate: Date;
  /**
   * An EntityDetailsList object that contains details about when an IAM entity (user or role) used
   * group or policy permissions in an attempt to access the specified Amazon Web Services service.
   */
  entityDetailsList: EntityDetails[];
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

export const getServiceLastAccessedDetailsWithEntitiesResponseSchema: Schema<GetServiceLastAccessedDetailsWithEntitiesResponse> =
  s.object<GetServiceLastAccessedDetailsWithEntitiesResponse>(
    {
      jobStatus: jobStatusSchema,
      jobCreationDate: s.dateTime(),
      jobCompletionDate: s.dateTime(),
      entityDetailsList: s.array(s.lazy(() => entityDetailsSchema)),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      error: s.optional(s.lazy(() => errorDetailsSchema)),
      _keysMap: {
        jobStatus: "JobStatus",
        jobCreationDate: "JobCreationDate",
        jobCompletionDate: "JobCompletionDate",
        entityDetailsList: "EntityDetailsList",
        isTruncated: "IsTruncated",
        marker: "Marker",
        error: "Error",
      },
    },
    { additionalProperties: s.json() },
  );
