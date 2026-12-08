import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDescriptorTypeSchema, type PolicyDescriptorType } from "./policy-descriptor-type.js";

export type ActionAssumeRoleWithSamlRequest = {
  /** @default "AssumeRoleWithSAML" */
  action?: "AssumeRoleWithSAML";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /** The Amazon Resource Name (ARN) of the role that the caller is assuming. */
  roleArn: string;
  /** The Amazon Resource Name (ARN) of the SAML provider in IAM that describes the IdP. */
  principalArn: string;
  /**
   * The base64 encoded SAML authentication response provided by the IdP. For more information, see
   * Configuring a Relying Party and Adding Claims in the IAM User Guide.
   */
  samlAssertion: string;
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
   * The duration, in seconds, of the role session. Your role session lasts for the duration that
   * you specify for the DurationSeconds parameter, or until the time specified in the SAML
   * authentication response's SessionNotOnOrAfter value, whichever is shorter. You can provide a
   * DurationSeconds value from 900 seconds (15 minutes) up to the maximum session duration setting
   * for the role. This setting can have a value from 1 hour to 12 hours. If you specify a value
   * higher than this setting, the operation fails. For example, if you specify a session duration
   * of 12 hours, but your administrator set the ma
   */
  durationSeconds?: number;
  minimumSessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssumeRoleWithSamlRequestSchema: Schema<ActionAssumeRoleWithSamlRequest> =
  s.object<ActionAssumeRoleWithSamlRequest>(
    {
      action: s.defaulted(s.literal("AssumeRoleWithSAML"), "AssumeRoleWithSAML"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      roleArn: s.string(),
      principalArn: s.string(),
      samlAssertion: s.string(),
      policyArns: s.optional(s.array(s.lazy(() => policyDescriptorTypeSchema))),
      policy: s.optional(s.string()),
      durationSeconds: s.optional(s.int()),
      minimumSessionTokenSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleArn: "RoleArn",
        principalArn: "PrincipalArn",
        samlAssertion: "SAMLAssertion",
        policyArns: "PolicyArns",
        policy: "Policy",
        durationSeconds: "DurationSeconds",
        minimumSessionTokenSize: "MinimumSessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
