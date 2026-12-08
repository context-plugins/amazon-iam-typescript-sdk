import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subjectDetailSchema, type SubjectDetail } from "./subject-detail.js";

export type SubjectDetailResponse = {
  subject?: SubjectDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectDetailResponseSchema: Schema<SubjectDetailResponse> = s.object<SubjectDetailResponse>(
  {
    subject: s.optional(s.lazy(() => subjectDetailSchema)),
  },
  { additionalProperties: s.json() },
);
