import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assumedRoleUserSchema, type AssumedRoleUser } from "./assumed-role-user.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type AssumeRoleWithWebIdentityResponse = {
  credentials?: Credentials;
  /**
   * The unique user identifier that is returned by the identity provider. This identifier is
   * associated with the WebIdentityToken that was submitted with the AssumeRoleWithWebIdentity
   * call. The identifier is typically unique to the user and the application that acquired the
   * WebIdentityToken (pairwise identifier). For OpenID Connect ID tokens, this field contains the
   * value returned by the identity provider as the token's sub (Subject) claim.
   */
  subjectFromWebIdentityToken?: string;
  assumedRoleUser?: AssumedRoleUser;
  /**
   * A percentage value that indicates the packed size of the session policies and session tags
   * combined passed in the request. The request fails if the packed size is greater than 100
   * percent, which means the policies and tags exceeded the allowed space.
   */
  packedPolicySize?: number;
  /**
   * The issuing authority of the web identity token presented. For OpenID Connect ID tokens, this
   * contains the value of the iss field. For OAuth 2.0 access tokens, this contains the value of
   * the ProviderId parameter that was passed in the AssumeRoleWithWebIdentity request.
   */
  provider?: string;
  /**
   * The intended audience (also known as client ID) of the web identity token. This is
   * traditionally the client identifier issued to the application that requested the web identity
   * token.
   */
  audience?: string;
  /**
   * The value of the source identity that is returned in the JSON web token (JWT) from the identity
   * provider. You can require users to set a source identity value when they assume a role. You do
   * this by using the sts:SourceIdentity condition key in a role trust policy. That way, actions
   * that are taken with the role are associated with that user. After the source identity is set,
   * the value cannot be changed. It is present in the request for all actions that are taken by the
   * role and persists across chained role sessions. You can configure your identity provider to use
   * an attribute associated with y
   */
  sourceIdentity?: string;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeRoleWithWebIdentityResponseSchema: Schema<AssumeRoleWithWebIdentityResponse> =
  s.object<AssumeRoleWithWebIdentityResponse>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      subjectFromWebIdentityToken: s.optional(s.string()),
      assumedRoleUser: s.optional(s.lazy(() => assumedRoleUserSchema)),
      packedPolicySize: s.optional(s.int()),
      provider: s.optional(s.string()),
      audience: s.optional(s.string()),
      sourceIdentity: s.optional(s.string()),
      sessionTokenUtilization: s.optional(s.int()),
      sessionTokenSize: s.optional(s.int()),
      _keysMap: {
        credentials: "Credentials",
        subjectFromWebIdentityToken: "SubjectFromWebIdentityToken",
        assumedRoleUser: "AssumedRoleUser",
        packedPolicySize: "PackedPolicySize",
        provider: "Provider",
        audience: "Audience",
        sourceIdentity: "SourceIdentity",
        sessionTokenUtilization: "SessionTokenUtilization",
        sessionTokenSize: "SessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
