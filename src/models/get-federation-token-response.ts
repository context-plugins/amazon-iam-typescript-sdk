import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";
import { federatedUserSchema, type FederatedUser } from "./federated-user.js";

export type GetFederationTokenResponse = {
  credentials?: Credentials;
  federatedUser?: FederatedUser;
  /**
   * A percentage value that indicates the packed size of the session policies and session tags
   * combined passed in the request. The request fails if the packed size is greater than 100
   * percent, which means the policies and tags exceeded the allowed space.
   */
  packedPolicySize?: number;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFederationTokenResponseSchema: Schema<GetFederationTokenResponse> =
  s.object<GetFederationTokenResponse>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      federatedUser: s.optional(s.lazy(() => federatedUserSchema)),
      packedPolicySize: s.optional(s.int()),
      sessionTokenUtilization: s.optional(s.int()),
      sessionTokenSize: s.optional(s.int()),
      _keysMap: {
        credentials: "Credentials",
        federatedUser: "FederatedUser",
        packedPolicySize: "PackedPolicySize",
        sessionTokenUtilization: "SessionTokenUtilization",
        sessionTokenSize: "SessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
