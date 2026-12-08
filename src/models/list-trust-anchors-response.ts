import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustAnchorDetailSchema, type TrustAnchorDetail } from "./trust-anchor-detail.js";

export type ListTrustAnchorsResponse = {
  /**
   * A token that indicates where the output should continue from, if a previous request did not
   * show all results. To get the next results, make the request again with this value.
   */
  nextToken?: string;
  /** A list of trust anchors. */
  trustAnchors?: TrustAnchorDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrustAnchorsResponseSchema: Schema<ListTrustAnchorsResponse> =
  s.object<ListTrustAnchorsResponse>(
    {
      nextToken: s.optional(s.string()),
      trustAnchors: s.optional(s.array(s.lazy(() => trustAnchorDetailSchema))),
    },
    { additionalProperties: s.json() },
  );
