import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDescriptorTypeSchema, type PolicyDescriptorType } from "./policy-descriptor-type.js";

export type ActionAssumeRoleWithWebIdentityRequest = {
  /** @default "AssumeRoleWithWebIdentity" */
  action?: "AssumeRoleWithWebIdentity";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The Amazon Resource Name (ARN) of the role that the caller is assuming. Additional
   * considerations apply to Amazon Cognito identity pools that assume cross-account IAM roles. The
   * trust policies of these roles must accept the cognito-identity.amazonaws.com service principal
   * and must contain the cognito-identity.amazonaws.com:aud condition key to restrict role
   * assumption to users from your intended identity pools. A policy that trusts Amazon Cognito
   * identity pools without this condition creates a risk that a user from an unintended identity
   * pool can assume the role. For more information, see Trus
   */
  roleArn: string;
  /**
   * An identifier for the assumed role session. Typically, you pass the name or identifier that is
   * associated with the user who is using your application. That way, the temporary security
   * credentials that your application will use are associated with that user. This session name is
   * included as part of the ARN and assumed role ID in the AssumedRoleUser response element. For
   * security purposes, administrators can view this field in CloudTrail logs to help identify who
   * performed an action in Amazon Web Services. Your administrator might require that you specify
   * your user name as the session name when
   */
  roleSessionName: string;
  /**
   * The OAuth 2.0 access token or OpenID Connect ID token that is provided by the identity
   * provider. Your application must get this token by authenticating the user who is using your
   * application with a web identity provider before the application makes an
   * AssumeRoleWithWebIdentity call. Timestamps in the token must be formatted as either an integer
   * or a long integer. Tokens must be signed using either RSA keys (RS256, RS384, or RS512) or
   * ECDSA keys (ES256, ES384, or ES512).
   */
  webIdentityToken: string;
  /**
   * The fully qualified host component of the domain name of the OAuth 2.0 identity provider. Do
   * not specify this value for an OpenID Connect identity provider. Currently www.amazon.com and
   * graph.facebook.com are the only supported identity providers for OAuth 2.0 access tokens. Do
   * not include URL schemes and port numbers. Do not specify this value for OpenID Connect ID
   * tokens.
   */
  providerId?: string;
  /**
   * The Amazon Resource Names (ARNs) of the IAM managed policies that you want to use as managed
   * session policies. The policies must exist in the same account as the role. This parameter is
   * optional. You can provide up to 10 managed policy ARNs. However, the plaintext that you use for
   * both inline and managed session policies can't exceed 2,048 characters. For more information
   * about ARNs, see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces in the
   * Amazon Web Services General Reference. An Amazon Web Services conversion compresses the passed
   * inline session policy, managed poli
   */
  policyArns?: PolicyDescriptorType[];
  /**
   * An IAM policy in JSON format that you want to use as an inline session policy. This parameter
   * is optional. Passing policies to this operation returns new temporary credentials. The
   * resulting session's permissions are the intersection of the role's identity-based policy and
   * the session policies. You can use the role's temporary credentials in subsequent Amazon Web
   * Services API calls to access resources in the account that owns the role. You cannot use
   * session policies to grant more permissions than those allowed by the identity-based policy of
   * the role that is being assumed. For more informatio
   */
  policy?: string;
  /**
   * The duration, in seconds, of the role session. The value can range from 900 seconds (15
   * minutes) up to the maximum session duration setting for the role. This setting can have a value
   * from 1 hour to 12 hours. If you specify a value higher than this setting, the operation fails.
   * For example, if you specify a session duration of 12 hours, but your administrator set the
   * maximum session duration to 6 hours, your operation fails. To learn how to view the maximum
   * value for your role, see View the Maximum Session Duration Setting for a Role in the IAM User
   * Guide. By default, the value is set to 3600
   */
  durationSeconds?: number;
  minimumSessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssumeRoleWithWebIdentityRequestSchema: Schema<ActionAssumeRoleWithWebIdentityRequest> =
  s.object<ActionAssumeRoleWithWebIdentityRequest>(
    {
      action: s.defaulted(s.literal("AssumeRoleWithWebIdentity"), "AssumeRoleWithWebIdentity"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      roleArn: s.string(),
      roleSessionName: s.string(),
      webIdentityToken: s.string(),
      providerId: s.optional(s.string()),
      policyArns: s.optional(s.array(s.lazy(() => policyDescriptorTypeSchema))),
      policy: s.optional(s.string()),
      durationSeconds: s.optional(s.int()),
      minimumSessionTokenSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleArn: "RoleArn",
        roleSessionName: "RoleSessionName",
        webIdentityToken: "WebIdentityToken",
        providerId: "ProviderId",
        policyArns: "PolicyArns",
        policy: "Policy",
        durationSeconds: "DurationSeconds",
        minimumSessionTokenSize: "MinimumSessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
