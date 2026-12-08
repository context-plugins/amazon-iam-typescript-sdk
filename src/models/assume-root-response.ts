import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type AssumeRootResponse = {
  credentials?: Credentials;
  /**
   * The source identity specified by the principal that is calling the AssumeRoot operation. You
   * can use the aws:SourceIdentity condition key to control access based on the value of source
   * identity. For more information about using source identity, see Monitor and control actions
   * taken with assumed roles in the IAM User Guide. The regex used to validate this parameter is a
   * string of characters consisting of upper- and lower-case alphanumeric characters with no
   * spaces. You can also include underscores or any of the following characters: =,.@-
   */
  sourceIdentity?: string;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeRootResponseSchema: Schema<AssumeRootResponse> = s.object<AssumeRootResponse>(
  {
    credentials: s.optional(s.lazy(() => credentialsSchema)),
    sourceIdentity: s.optional(s.string()),
    sessionTokenUtilization: s.optional(s.int()),
    sessionTokenSize: s.optional(s.int()),
    _keysMap: {
      credentials: "Credentials",
      sourceIdentity: "SourceIdentity",
      sessionTokenUtilization: "SessionTokenUtilization",
      sessionTokenSize: "SessionTokenSize",
    },
  },
  { additionalProperties: s.json() },
);
