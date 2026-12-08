import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stsTagSchema, type StsTag } from "./sts-tag.js";

export type ActionGetWebIdentityTokenRequest = {
  /** @default "GetWebIdentityToken" */
  action?: "GetWebIdentityToken";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The intended recipient of the web identity token. This value populates the aud claim in the JWT
   * and should identify the service or application that will validate and use the token. The
   * external service should verify this claim to ensure the token was intended for their use.
   */
  audience: string[];
  /**
   * The duration, in seconds, for which the JSON Web Token (JWT) will remain valid. The value can
   * range from 60 seconds (1 minute) to 3600 seconds (1 hour). If not specified, the default
   * duration is 300 seconds (5 minutes). The token is designed to be short-lived and should be used
   * for proof of identity, then exchanged for credentials or short-lived tokens in the external
   * service.
   */
  durationSeconds?: number;
  /**
   * The cryptographic algorithm to use for signing the JSON Web Token (JWT). Valid values are RS256
   * (RSA with SHA-256) and ES384 (ECDSA using P-384 curve with SHA-384).
   */
  signingAlgorithm: string;
  /**
   * An optional list of tags to include in the JSON Web Token (JWT). These tags are added as custom
   * claims to the JWT and can be used by the downstream service for authorization decisions.
   */
  tags?: StsTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetWebIdentityTokenRequestSchema: Schema<ActionGetWebIdentityTokenRequest> =
  s.object<ActionGetWebIdentityTokenRequest>(
    {
      action: s.defaulted(s.literal("GetWebIdentityToken"), "GetWebIdentityToken"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      audience: s.array(s.string()),
      durationSeconds: s.optional(s.int()),
      signingAlgorithm: s.string(),
      tags: s.optional(s.array(s.lazy(() => stsTagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        audience: "Audience",
        durationSeconds: "DurationSeconds",
        signingAlgorithm: "SigningAlgorithm",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
