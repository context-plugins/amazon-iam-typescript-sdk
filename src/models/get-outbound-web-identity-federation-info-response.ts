import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOutboundWebIdentityFederationInfoResponse = {
  /**
   * A unique issuer URL for your Amazon Web Services account that hosts the OpenID Connect (OIDC)
   * discovery endpoints at /.well-known/openid-configuration and /.well-known/jwks.json. The OpenID
   * Connect (OIDC) discovery endpoints contain verification keys and metadata necessary for token
   * verification.
   */
  issuerIdentifier?: string;
  /**
   * Indicates whether outbound identity federation is currently enabled for your Amazon Web
   * Services account. When true, IAM principals in the account can call the GetWebIdentityToken API
   * to obtain JSON Web Tokens (JWTs) for authentication with external services.
   */
  jwtVendingEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutboundWebIdentityFederationInfoResponseSchema: Schema<GetOutboundWebIdentityFederationInfoResponse> =
  s.object<GetOutboundWebIdentityFederationInfoResponse>(
    {
      issuerIdentifier: s.optional(s.string()),
      jwtVendingEnabled: s.optional(s.boolean()),
      _keysMap: {
        issuerIdentifier: "IssuerIdentifier",
        jwtVendingEnabled: "JwtVendingEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
