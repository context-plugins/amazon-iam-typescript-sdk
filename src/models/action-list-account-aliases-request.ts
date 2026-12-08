import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListAccountAliasesRequest = {
  /** @default "ListAccountAliases" */
  action?: "ListAccountAliases";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionListAccountAliasesRequestSchema: Schema<ActionListAccountAliasesRequest> =
  s.object<ActionListAccountAliasesRequest>(
    {
      action: s.defaulted(s.literal("ListAccountAliases"), "ListAccountAliases"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
