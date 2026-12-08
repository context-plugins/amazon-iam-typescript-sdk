import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyUsageFilterSchema, type PolicyUsageFilter } from "./policy-usage-filter.js";
import { scopeSchema, type Scope } from "./scope.js";

export type ActionListPoliciesRequest = {
  /** @default "ListPolicies" */
  action?: "ListPolicies";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The scope to use for filtering the results. To list only Amazon Web Services managed policies,
   * set Scope to AWS. To list only the customer managed policies in your Amazon Web Services
   * account, set Scope to Local. This parameter is optional. If it is not included, or if it is set
   * to All, all policies are returned.
   */
  scope?: Scope;
  /**
   * A flag to filter the results to only the attached policies. When OnlyAttached is true, the
   * returned list contains only the policies that are attached to an IAM user, group, or role. When
   * OnlyAttached is false, or when the parameter is not included, all policies are returned.
   */
  onlyAttached?: boolean;
  /**
   * The path prefix for filtering the results. This parameter is optional. If it is not included,
   * it defaults to a slash (/), listing all policies. This parameter allows (through its regex
   * pattern) a string of characters consisting of either a forward slash (/) by itself or a string
   * that must begin and end with forward slashes. In addition, it can contain any ASCII character
   * from the ! (\u0021) through the DEL character (\u007F), including most punctuation characters,
   * digits, and upper and lowercased letters.
   */
  pathPrefix?: string;
  /**
   * The policy usage method to use for filtering the results. To list only permissions policies,
   * set PolicyUsageFilter to PermissionsPolicy. To list only the policies used to set permissions
   * boundaries, set the value to PermissionsBoundary. This parameter is optional. If it is not
   * included, all policies are returned.
   */
  policyUsageFilter?: PolicyUsageFilter;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true. If you do not include this parameter, the number of items defaults to 100.
   * Note that IAM might return fewer results, even when there are more results available. In that
   * case, the IsTruncated response element returns true, and Marker contains a value to include in
   * the subsequent call that tells the service where to continue from.
   */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListPoliciesRequestSchema: Schema<ActionListPoliciesRequest> =
  s.object<ActionListPoliciesRequest>(
    {
      action: s.defaulted(s.literal("ListPolicies"), "ListPolicies"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      scope: s.optional(s.lazy(() => scopeSchema)),
      onlyAttached: s.optional(s.boolean()),
      pathPrefix: s.optional(s.string()),
      policyUsageFilter: s.optional(s.lazy(() => policyUsageFilterSchema)),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        scope: "Scope",
        onlyAttached: "OnlyAttached",
        pathPrefix: "PathPrefix",
        policyUsageFilter: "PolicyUsageFilter",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
