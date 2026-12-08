import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWebIdentityTokenResponse = {
  /**
   * A signed JSON Web Token (JWT) that represents the caller's Amazon Web Services identity. The
   * token contains standard JWT claims such as subject, audience, expiration time, and additional
   * identity attributes added by STS as custom claims. You can also add your own custom claims to
   * the token by passing tags as request parameters to the GetWebIdentityToken API. The token is
   * signed using the specified signing algorithm and can be verified using the verification keys
   * available at the issuer's JWKS endpoint.
   */
  webIdentityToken?: string;
  /**
   * The date and time when the web identity token expires, in UTC. The expiration is determined by
   * adding the DurationSeconds value to the time the token was issued. After this time, the token
   * should no longer be considered valid.
   */
  expiration?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWebIdentityTokenResponseSchema: Schema<GetWebIdentityTokenResponse> =
  s.object<GetWebIdentityTokenResponse>(
    {
      webIdentityToken: s.optional(s.string()),
      expiration: s.optional(s.dateTime()),
      _keysMap: {
        webIdentityToken: "WebIdentityToken",
        expiration: "Expiration",
      },
    },
    { additionalProperties: s.json() },
  );
