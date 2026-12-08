import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assumedRoleUserSchema, type AssumedRoleUser } from "./assumed-role-user.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type AssumeRoleResponse = {
  credentials?: Credentials;
  assumedRoleUser?: AssumedRoleUser;
  /**
   * A percentage value that indicates the packed size of the session policies and session tags
   * combined passed in the request. The request fails if the packed size is greater than 100
   * percent, which means the policies and tags exceeded the allowed space.
   */
  packedPolicySize?: number;
  /**
   * The source identity specified by the principal that is calling the AssumeRole operation. You
   * can require users to specify a source identity when they assume a role. You do this by using
   * the sts:SourceIdentity condition key in a role trust policy. You can use source identity
   * information in CloudTrail logs to determine who took actions with a role. You can use the
   * aws:SourceIdentity condition key to further control access to Amazon Web Services resources
   * based on the value of source identity. For more information about using source identity, see
   * Monitor and control actions taken with assumed rol
   */
  sourceIdentity?: string;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeRoleResponseSchema: Schema<AssumeRoleResponse> = s.object<AssumeRoleResponse>(
  {
    credentials: s.optional(s.lazy(() => credentialsSchema)),
    assumedRoleUser: s.optional(s.lazy(() => assumedRoleUserSchema)),
    packedPolicySize: s.optional(s.int()),
    sourceIdentity: s.optional(s.string()),
    sessionTokenUtilization: s.optional(s.int()),
    sessionTokenSize: s.optional(s.int()),
    _keysMap: {
      credentials: "Credentials",
      assumedRoleUser: "AssumedRoleUser",
      packedPolicySize: "PackedPolicySize",
      sourceIdentity: "SourceIdentity",
      sessionTokenUtilization: "SessionTokenUtilization",
      sessionTokenSize: "SessionTokenSize",
    },
  },
  { additionalProperties: s.json() },
);
