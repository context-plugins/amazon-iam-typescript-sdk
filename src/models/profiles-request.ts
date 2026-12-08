import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesanywhereTagSchema, type RolesanywhereTag } from "./rolesanywhere-tag.js";

export type ProfilesRequest = {
  /** The name of the profile. */
  name: string;
  /**
   * Unused, saved for future use. Will likely specify whether instance properties are required in
   * temporary credential requests with this profile.
   */
  requireInstanceProperties?: boolean;
  /** A session policy that applies to the trust boundary of the vended session credentials. */
  sessionPolicy?: string;
  /** A list of IAM roles that this profile can assume in a temporary credential request. */
  roleArns: string[];
  /** A list of managed policy ARNs that apply to the vended session credentials. */
  managedPolicyArns?: string[];
  /**
   * Used to determine how long sessions vended using this profile are valid for. See the Expiration
   * section of the CreateSession API documentation page for more details. In requests, if this
   * value is not provided, the default value will be 3600.
   */
  durationSeconds?: number;
  /** Specifies whether the profile is enabled. */
  enabled?: boolean;
  /** The tags to attach to the profile. */
  tags?: RolesanywhereTag[];
  /**
   * Used to determine if a custom role session name will be accepted in a temporary credential
   * request.
   */
  acceptRoleSessionName?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profilesRequestSchema: Schema<ProfilesRequest> = s.object<ProfilesRequest>(
  {
    name: s.string(),
    requireInstanceProperties: s.optional(s.boolean()),
    sessionPolicy: s.optional(s.string()),
    roleArns: s.array(s.string()),
    managedPolicyArns: s.optional(s.array(s.string())),
    durationSeconds: s.optional(s.int()),
    enabled: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => rolesanywhereTagSchema))),
    acceptRoleSessionName: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
