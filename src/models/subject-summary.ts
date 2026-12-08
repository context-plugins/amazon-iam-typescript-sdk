import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubjectSummary = {
  /** The ARN of the resource. */
  subjectArn?: string;
  /** The id of the resource. */
  subjectId?: string;
  /** The enabled status of the subject. */
  enabled?: boolean;
  /** The x509 principal identifier of the authenticating certificate. */
  x509Subject?: string;
  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential
   * request.
   */
  lastSeenAt?: string;
  /**
   * The ISO-8601 time stamp of when the certificate was first used in a temporary credential
   * request.
   */
  createdAt?: string;
  /** The ISO-8601 timestamp when the subject was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectSummarySchema: Schema<SubjectSummary> = s.object<SubjectSummary>(
  {
    subjectArn: s.optional(s.string()),
    subjectId: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    x509Subject: s.optional(s.string()),
    lastSeenAt: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
