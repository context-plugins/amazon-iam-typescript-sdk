import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCallerIdentityResponse = {
  /**
   * The unique identifier of the calling entity. The exact value depends on the type of entity that
   * is making the call. The values returned are those listed in the aws:userid column in the
   * Principal table found on the Policy Variables reference page in the IAM User Guide.
   */
  userId?: string;
  /**
   * The Amazon Web Services account ID number of the account that owns or contains the calling
   * entity.
   */
  account?: string;
  /** The Amazon Web Services ARN associated with the calling entity. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCallerIdentityResponseSchema: Schema<GetCallerIdentityResponse> =
  s.object<GetCallerIdentityResponse>(
    {
      userId: s.optional(s.string()),
      account: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        userId: "UserId",
        account: "Account",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
