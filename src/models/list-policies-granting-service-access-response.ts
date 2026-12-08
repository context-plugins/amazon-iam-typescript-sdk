import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listPoliciesGrantingServiceAccessEntrySchema,
  type ListPoliciesGrantingServiceAccessEntry,
} from "./list-policies-granting-service-access-entry.js";

export type ListPoliciesGrantingServiceAccessResponse = {
  /**
   * A ListPoliciesGrantingServiceAccess object that contains details about the permissions policies
   * attached to the specified identity (user, group, or role).
   */
  policiesGrantingServiceAccess: ListPoliciesGrantingServiceAccessEntry[];
  /**
   * A flag that indicates whether there are more items to return. If your results were truncated,
   * you can make a subsequent pagination request using the Marker request parameter to retrieve
   * more items. We recommend that you check IsTruncated after every call to ensure that you receive
   * all your results.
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

export const listPoliciesGrantingServiceAccessResponseSchema: Schema<ListPoliciesGrantingServiceAccessResponse> =
  s.object<ListPoliciesGrantingServiceAccessResponse>(
    {
      policiesGrantingServiceAccess: s.array(s.lazy(() => listPoliciesGrantingServiceAccessEntrySchema)),
      isTruncated: s.optional(s.boolean()),
      marker: s.optional(s.string()),
      _keysMap: {
        policiesGrantingServiceAccess: "PoliciesGrantingServiceAccess",
        isTruncated: "IsTruncated",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
