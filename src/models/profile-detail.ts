import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeMappingSchema, type AttributeMapping } from "./attribute-mapping.js";

export type ProfileDetail = {
  /** The unique identifier of the profile. */
  profileId?: string;
  /** The ARN of the profile. */
  profileArn?: string;
  /** The name of the profile. */
  name?: string;
  /**
   * Unused, saved for future use. Will likely specify whether instance properties are required in
   * temporary credential requests with this profile.
   */
  requireInstanceProperties?: boolean;
  /** Indicates whether the profile is enabled. */
  enabled?: boolean;
  /** The Amazon Web Services account that created the profile. */
  createdBy?: string;
  /** A session policy that applies to the trust boundary of the vended session credentials. */
  sessionPolicy?: string;
  /** A list of IAM roles that this profile can assume in a temporary credential request. */
  roleArns?: string[];
  /** A list of managed policy ARNs that apply to the vended session credentials. */
  managedPolicyArns?: string[];
  /** The ISO-8601 timestamp when the profile was created. */
  createdAt?: string;
  /** The ISO-8601 timestamp when the profile was last updated. */
  updatedAt?: string;
  /**
   * Used to determine how long sessions vended using this profile are valid for. See the Expiration
   * section of the CreateSession API documentation page for more details. In requests, if this
   * value is not provided, the default value will be 3600.
   */
  durationSeconds?: number;
  /**
   * Used to determine if a custom role session name will be accepted in a temporary credential
   * request.
   */
  acceptRoleSessionName?: boolean;
  /** A mapping applied to the authenticating end-entity certificate. */
  attributeMappings?: AttributeMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileDetailSchema: Schema<ProfileDetail> = s.object<ProfileDetail>(
  {
    profileId: s.optional(s.string()),
    profileArn: s.optional(s.string()),
    name: s.optional(s.string()),
    requireInstanceProperties: s.optional(s.boolean()),
    enabled: s.optional(s.boolean()),
    createdBy: s.optional(s.string()),
    sessionPolicy: s.optional(s.string()),
    roleArns: s.optional(s.array(s.string())),
    managedPolicyArns: s.optional(s.array(s.string())),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    durationSeconds: s.optional(s.int()),
    acceptRoleSessionName: s.optional(s.boolean()),
    attributeMappings: s.optional(s.array(s.lazy(() => attributeMappingSchema))),
  },
  { additionalProperties: s.json() },
);
