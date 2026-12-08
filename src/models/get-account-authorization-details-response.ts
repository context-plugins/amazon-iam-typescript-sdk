import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupDetailSchema, type GroupDetail } from "./group-detail.js";
import { managedPolicyDetailSchema, type ManagedPolicyDetail } from "./managed-policy-detail.js";
import { roleDetailSchema, type RoleDetail } from "./role-detail.js";
import { userDetailSchema, type UserDetail } from "./user-detail.js";

export type GetAccountAuthorizationDetailsResponse = {
  /** A list containing information about IAM users. */
  userDetailList?: UserDetail[];
  /** A list containing information about IAM groups. */
  groupDetailList?: GroupDetail[];
  /** A list containing information about IAM roles. */
  roleDetailList?: RoleDetail[];
  /** A list containing information about managed policies. */
  policies?: ManagedPolicyDetail[];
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

export const getAccountAuthorizationDetailsResponseSchema: Schema<GetAccountAuthorizationDetailsResponse> =
  s.object<GetAccountAuthorizationDetailsResponse>(
    {
      userDetailList: s.optional(s.array(s.lazy(() => userDetailSchema))),
      groupDetailList: s.optional(s.array(s.lazy(() => groupDetailSchema))),
      roleDetailList: s.optional(s.array(s.lazy(() => roleDetailSchema))),
      policies: s.optional(s.array(s.lazy(() => managedPolicyDetailSchema))),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      _keysMap: {
        userDetailList: "UserDetailList",
        groupDetailList: "GroupDetailList",
        roleDetailList: "RoleDetailList",
        policies: "Policies",
        isTruncated: "IsTruncated",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
