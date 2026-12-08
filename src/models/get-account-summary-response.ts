import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccountSummaryResponse = {
  /** A set of key–value pairs containing information about IAM entity usage and IAM quotas. */
  summaryMap?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountSummaryResponseSchema: Schema<GetAccountSummaryResponse> =
  s.object<GetAccountSummaryResponse>(
    {
      summaryMap: s.optional(s.record(s.string(), s.int())),
      _keysMap: {
        summaryMap: "SummaryMap",
      },
    },
    { additionalProperties: s.json() },
  );
