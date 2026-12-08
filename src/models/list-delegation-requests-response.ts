import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegationRequestSchema, type DelegationRequest } from "./delegation-request.js";

export type ListDelegationRequestsResponse = {
  /** A list of delegation requests that match the specified criteria. */
  delegationRequests?: DelegationRequest[];
  /**
   * When isTruncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent pagination request.
   */
  marker?: string;
  /**
   * A flag that indicates whether there are more items to return. If your results were truncated,
   * you can make a subsequent pagination request using the Marker request parameter to retrieve
   * more items.
   */
  isTruncated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDelegationRequestsResponseSchema: Schema<ListDelegationRequestsResponse> =
  s.object<ListDelegationRequestsResponse>(
    {
      delegationRequests: s.optional(s.array(s.lazy(() => delegationRequestSchema))),
      marker: s.optional(s.string()),
      isTruncated: s.optional(s.boolean()),
      _keysMap: {
        delegationRequests: "DelegationRequests",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
