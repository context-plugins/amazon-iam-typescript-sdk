import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyUser = {
  /** The name (friendly name, not ARN) identifying the user. */
  userName?: string;
  /**
   * The stable and unique string identifying the user. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyUserSchema: Schema<PolicyUser> = s.object<PolicyUser>(
  {
    userName: s.optional(s.string()),
    userId: s.optional(s.string()),
    _keysMap: {
      userName: "UserName",
      userId: "UserId",
    },
  },
  { additionalProperties: s.json() },
);
