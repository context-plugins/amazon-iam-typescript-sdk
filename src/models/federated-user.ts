import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FederatedUser = {
  /**
   * The string that identifies the federated user associated with the credentials, similar to the
   * unique ID of an IAM user.
   */
  federatedUserId: string;
  /**
   * The ARN that specifies the federated user that is associated with the credentials. For more
   * information about ARNs and how to use them in policies, see IAM Identifiers in the IAM User
   * Guide.
   */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const federatedUserSchema: Schema<FederatedUser> = s.object<FederatedUser>(
  {
    federatedUserId: s.string(),
    arn: s.string(),
    _keysMap: {
      federatedUserId: "FederatedUserId",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
