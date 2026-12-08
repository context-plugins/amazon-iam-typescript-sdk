import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListGroupsRequest = {
  /** @default "ListGroups" */
  action?: "ListGroups";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The path prefix for filtering the results. For example, the prefix
   * /division_abc/subdivision_xyz/ gets all groups whose path starts with
   * /division_abc/subdivision_xyz/. This parameter is optional. If it is not included, it defaults
   * to a slash (/), listing all groups. This parameter allows (through its regex pattern) a string
   * of characters consisting of either a forward slash (/) by itself or a string that must begin
   * and end with forward slashes. In addition, it can contain any ASCII character from the !
   * (\u0021) through the DEL character (\u007F), including most punctuation characters, digits,
   */
  pathPrefix?: string;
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

export const actionListGroupsRequestSchema: Schema<ActionListGroupsRequest> =
  s.object<ActionListGroupsRequest>(
    {
      action: s.defaulted(s.literal("ListGroups"), "ListGroups"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      pathPrefix: s.optional(s.string()),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        pathPrefix: "PathPrefix",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
