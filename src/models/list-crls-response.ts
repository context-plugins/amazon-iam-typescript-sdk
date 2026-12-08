import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crlDetailSchema, type CrlDetail } from "./crl-detail.js";

export type ListCrlsResponse = {
  /**
   * A token that indicates where the output should continue from, if a previous request did not
   * show all results. To get the next results, make the request again with this value.
   */
  nextToken?: string;
  /** A list of certificate revocation lists (CRL). */
  crls?: CrlDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCrlsResponseSchema: Schema<ListCrlsResponse> = s.object<ListCrlsResponse>(
  {
    nextToken: s.optional(s.string()),
    crls: s.optional(s.array(s.lazy(() => crlDetailSchema))),
  },
  { additionalProperties: s.json() },
);
