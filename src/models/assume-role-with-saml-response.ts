import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assumedRoleUserSchema, type AssumedRoleUser } from "./assumed-role-user.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type AssumeRoleWithSamlResponse = {
  credentials?: Credentials;
  assumedRoleUser?: AssumedRoleUser;
  /**
   * A percentage value that indicates the packed size of the session policies and session tags
   * combined passed in the request. The request fails if the packed size is greater than 100
   * percent, which means the policies and tags exceeded the allowed space.
   */
  packedPolicySize?: number;
  /** The value of the NameID element in the Subject element of the SAML assertion. */
  subject?: string;
  /**
   * The format of the name ID, as defined by the Format attribute in the NameID element of the SAML
   * assertion. Typical examples of the format are transient or persistent. If the format includes
   * the prefix urn:oasis:names:tc:SAML:2.0:nameid-format, that prefix is removed. For example,
   * urn:oasis:names:tc:SAML:2.0:nameid-format:transient is returned as transient. If the format
   * includes any other prefix, the format is returned with no modifications.
   */
  subjectType?: string;
  /** The value of the Issuer element of the SAML assertion. */
  issuer?: string;
  /**
   * The value of the Recipient attribute of the SubjectConfirmationData element of the SAML
   * assertion.
   */
  audience?: string;
  /**
   * A hash value based on the concatenation of the following: The Issuer response value. The Amazon
   * Web Services account ID. The friendly name (the last part of the ARN) of the SAML provider in
   * IAM. The combination of NameQualifier and Subject can be used to uniquely identify a user. The
   * following pseudocode shows how the hash value is calculated: BASE64 ( SHA1 (
   * "https://example.com/saml" + "123456789012" + "/MySAMLIdP" ) )
   */
  nameQualifier?: string;
  /**
   * The value in the SourceIdentity attribute in the SAML assertion. The source identity value
   * persists across chained role sessions. You can require users to set a source identity value
   * when they assume a role. You do this by using the sts:SourceIdentity condition key in a role
   * trust policy. That way, actions that are taken with the role are associated with that user.
   * After the source identity is set, the value cannot be changed. It is present in the request for
   * all actions that are taken by the role and persists across chained role sessions. You can
   * configure your SAML identity provider to use a
   */
  sourceIdentity?: string;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assumeRoleWithSamlResponseSchema: Schema<AssumeRoleWithSamlResponse> =
  s.object<AssumeRoleWithSamlResponse>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      assumedRoleUser: s.optional(s.lazy(() => assumedRoleUserSchema)),
      packedPolicySize: s.optional(s.int()),
      subject: s.optional(s.string()),
      subjectType: s.optional(s.string()),
      issuer: s.optional(s.string()),
      audience: s.optional(s.string()),
      nameQualifier: s.optional(s.string()),
      sourceIdentity: s.optional(s.string()),
      sessionTokenUtilization: s.optional(s.int()),
      sessionTokenSize: s.optional(s.int()),
      _keysMap: {
        credentials: "Credentials",
        assumedRoleUser: "AssumedRoleUser",
        packedPolicySize: "PackedPolicySize",
        subject: "Subject",
        subjectType: "SubjectType",
        issuer: "Issuer",
        audience: "Audience",
        nameQualifier: "NameQualifier",
        sourceIdentity: "SourceIdentity",
        sessionTokenUtilization: "SessionTokenUtilization",
        sessionTokenSize: "SessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
