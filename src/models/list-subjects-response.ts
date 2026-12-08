import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subjectSummarySchema, type SubjectSummary } from "./subject-summary.js";

export type ListSubjectsResponse = {
  /** A list of subjects. */
  subjects?: SubjectSummary[];
  /**
   * A token that indicates where the output should continue from, if a previous request did not
   * show all results. To get the next results, make the request again with this value.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSubjectsResponseSchema: Schema<ListSubjectsResponse> = s.object<ListSubjectsResponse>(
  {
    subjects: s.optional(s.array(s.lazy(() => subjectSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
