import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccessKeyInfoResponse = {
  /** The number used to identify the Amazon Web Services account. */
  account?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessKeyInfoResponseSchema: Schema<GetAccessKeyInfoResponse> =
  s.object<GetAccessKeyInfoResponse>(
    {
      account: s.optional(s.string()),
      _keysMap: {
        account: "Account",
      },
    },
    { additionalProperties: s.json() },
  );
