import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialSummarySchema, type CredentialSummary } from "./credential-summary.js";
import { instancePropertySchema, type InstanceProperty } from "./instance-property.js";

export type SubjectDetail = {
  /** The ARN of the resource. */
  subjectArn?: string;
  /** The id of the resource */
  subjectId?: string;
  /** The enabled status of the subject. */
  enabled?: boolean;
  /** The x509 principal identifier of the authenticating certificate. */
  x509Subject?: string;
  /**
   * The ISO-8601 timestamp of the last time this subject requested temporary session credentials.
   */
  lastSeenAt?: string;
  /** The ISO-8601 timestamp when the subject was created. */
  createdAt?: string;
  /** The ISO-8601 timestamp when the subject was last updated. */
  updatedAt?: string;
  /** The temporary session credentials vended at the last authenticating call with this subject. */
  credentials?: CredentialSummary[];
  /** The specified instance properties associated with the request. */
  instanceProperties?: InstanceProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subjectDetailSchema: Schema<SubjectDetail> = s.object<SubjectDetail>(
  {
    subjectArn: s.optional(s.string()),
    subjectId: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
    x509Subject: s.optional(s.string()),
    lastSeenAt: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    credentials: s.optional(s.array(s.lazy(() => credentialSummarySchema))),
    instanceProperties: s.optional(s.array(s.lazy(() => instancePropertySchema))),
  },
  { additionalProperties: s.json() },
);
