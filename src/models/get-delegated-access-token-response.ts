import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetDelegatedAccessTokenResponse = {
  credentials?: Credentials;
  /**
   * The percentage of the maximum policy size that is used by the session policy. The policy size
   * is calculated as the sum of all the session policies and permission boundaries attached to the
   * session. If the packed size exceeds 100%, the request fails.
   */
  packedPolicySize?: number;
  /**
   * The Amazon Resource Name (ARN) of the principal that was assumed when obtaining the delegated
   * access token. This ARN identifies the IAM entity whose permissions are granted by the temporary
   * credentials.
   */
  assumedPrincipal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegatedAccessTokenResponseSchema: Schema<GetDelegatedAccessTokenResponse> =
  s.object<GetDelegatedAccessTokenResponse>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      packedPolicySize: s.optional(s.int()),
      assumedPrincipal: s.optional(s.string()),
      _keysMap: {
        credentials: "Credentials",
        packedPolicySize: "PackedPolicySize",
        assumedPrincipal: "AssumedPrincipal",
      },
    },
    { additionalProperties: s.json() },
  );
