import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionGetAccountAuthorizationDetailsRequest = {
  /** @default "GetAccountAuthorizationDetails" */
  action?: "GetAccountAuthorizationDetails";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * A list of entity types used to filter the results. Only the entities that match the types you
   * specify are included in the output. Use the value LocalManagedPolicy to include customer
   * managed policies. The format for this parameter is a comma-separated (if more than one) list of
   * strings. Each string value in the list must be one of the valid values listed below.
   */
  filter?: Filter[];
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true. If you do not include this parameter, the number of items defaults to 100.
   * Note that IAM might return fewer results, even when there are more results available. In that
   * case, the IsTruncated response element returns true, and Marker contains a value to include in
   * the subsequent call that tells the service where to continue from.
   */
  maxItems?: number;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAccountAuthorizationDetailsRequestSchema: Schema<ActionGetAccountAuthorizationDetailsRequest> =
  s.object<ActionGetAccountAuthorizationDetailsRequest>(
    {
      action: s.defaulted(s.literal("GetAccountAuthorizationDetails"), "GetAccountAuthorizationDetails"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      filter: s.optional(s.array(s.lazy(() => filterSchema))),
      maxItems: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        filter: "Filter",
        maxItems: "MaxItems",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
