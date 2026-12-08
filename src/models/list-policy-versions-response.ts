import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyVersionSchema, type PolicyVersion } from "./policy-version.js";

export type ListPolicyVersionsResponse = {
  /**
   * A list of policy versions. For more information about managed policy versions, see Versioning
   * for managed policies in the IAM User Guide.
   */
  versions?: PolicyVersion[];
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

export const listPolicyVersionsResponseSchema: Schema<ListPolicyVersionsResponse> =
  s.object<ListPolicyVersionsResponse>(
    {
      versions: s.optional(s.array(s.lazy(() => policyVersionSchema))),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      _keysMap: {
        versions: "Versions",
        isTruncated: "IsTruncated",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
