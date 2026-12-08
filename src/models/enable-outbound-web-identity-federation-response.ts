import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableOutboundWebIdentityFederationResponse = {
  /**
   * A unique issuer URL for your Amazon Web Services account that hosts the OpenID Connect (OIDC)
   * discovery endpoints at /.well-known/openid-configuration and /.well-known/jwks.json. The OpenID
   * Connect (OIDC) discovery endpoints contain verification keys and metadata necessary for token
   * verification.
   */
  issuerIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableOutboundWebIdentityFederationResponseSchema: Schema<EnableOutboundWebIdentityFederationResponse> =
  s.object<EnableOutboundWebIdentityFederationResponse>(
    {
      issuerIdentifier: s.optional(s.string()),
      _keysMap: {
        issuerIdentifier: "IssuerIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
