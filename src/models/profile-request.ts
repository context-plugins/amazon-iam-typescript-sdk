import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProfileRequest = {
  /** The name of the profile. */
  name?: string;
  /** A session policy that applies to the trust boundary of the vended session credentials. */
  sessionPolicy?: string;
  /** A list of IAM roles that this profile can assume in a temporary credential request. */
  roleArns?: string[];
  /** A list of managed policy ARNs that apply to the vended session credentials. */
  managedPolicyArns?: string[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileRequestSchema: Schema<ProfileRequest> = s.object<ProfileRequest>(
  {
    name: s.optional(s.string()),
    sessionPolicy: s.optional(s.string()),
    roleArns: s.optional(s.array(s.string())),
    managedPolicyArns: s.optional(s.array(s.string())),
    durationSeconds: s.optional(s.int()),
    acceptRoleSessionName: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
