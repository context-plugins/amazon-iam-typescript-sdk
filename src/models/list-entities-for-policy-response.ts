import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyGroupSchema, type PolicyGroup } from "./policy-group.js";
import { policyRoleSchema, type PolicyRole } from "./policy-role.js";
import { policyUserSchema, type PolicyUser } from "./policy-user.js";

export type ListEntitiesForPolicyResponse = {
  /** A list of IAM groups that the policy is attached to. */
  policyGroups?: PolicyGroup[];
  /** A list of IAM users that the policy is attached to. */
  policyUsers?: PolicyUser[];
  /** A list of IAM roles that the policy is attached to. */
  policyRoles?: PolicyRole[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEntitiesForPolicyResponseSchema: Schema<ListEntitiesForPolicyResponse> =
  s.object<ListEntitiesForPolicyResponse>(
    {
      policyGroups: s.optional(s.array(s.lazy(() => policyGroupSchema))),
      policyUsers: s.optional(s.array(s.lazy(() => policyUserSchema))),
      policyRoles: s.optional(s.array(s.lazy(() => policyRoleSchema))),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      _keysMap: {
        policyGroups: "PolicyGroups",
        policyUsers: "PolicyUsers",
        policyRoles: "PolicyRoles",
        isTruncated: "IsTruncated",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
