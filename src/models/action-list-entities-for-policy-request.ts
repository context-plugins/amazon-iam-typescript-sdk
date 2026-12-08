import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityFilterSchema, type EntityFilter } from "./entity-filter.js";
import { policyUsageFilterSchema, type PolicyUsageFilter } from "./policy-usage-filter.js";

export type ActionListEntitiesForPolicyRequest = {
  /** @default "ListEntitiesForPolicy" */
  action?: "ListEntitiesForPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the IAM policy for which you want the versions. For more
   * information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General
   * Reference.
   */
  policyArn: string;
  /**
   * The entity type to use for filtering the results. For example, when EntityFilter is Role, only
   * the roles that are attached to the specified policy are returned. This parameter is optional.
   * If it is not included, all attached entities (users, groups, and roles) are returned. The
   * argument for this parameter must be one of the valid values listed below.
   */
  entityFilter?: EntityFilter;
  /**
   * The path prefix for filtering the results. This parameter is optional. If it is not included,
   * it defaults to a slash (/), listing all entities. This parameter allows (through its regex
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

export const actionListEntitiesForPolicyRequestSchema: Schema<ActionListEntitiesForPolicyRequest> =
  s.object<ActionListEntitiesForPolicyRequest>(
    {
      action: s.defaulted(s.literal("ListEntitiesForPolicy"), "ListEntitiesForPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policyArn: s.string(),
      entityFilter: s.optional(s.lazy(() => entityFilterSchema)),
      pathPrefix: s.optional(s.string()),
      policyUsageFilter: s.optional(s.lazy(() => policyUsageFilterSchema)),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyArn: "PolicyArn",
        entityFilter: "EntityFilter",
        pathPrefix: "PathPrefix",
        policyUsageFilter: "PolicyUsageFilter",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
