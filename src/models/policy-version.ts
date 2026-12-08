import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyVersion = {
  /**
   * The policy document. The policy document is returned in the response to the GetPolicyVersion
   * and GetAccountAuthorizationDetails operations. It is not returned in the response to the
   * CreatePolicyVersion or ListPolicyVersions operations. The policy document returned in this
   * structure is URL-encoded compliant with RFC 3986. You can use a URL decoding method to convert
   * the policy back to plain JSON text. For example, if you use Java, you can use the decode method
   * of the java.net.URLDecoder utility class in the Java SDK. Other languages and SDKs provide
   * similar functionality.
   */
  document?: string;
  /**
   * The identifier for the policy version. Policy version identifiers always begin with v (always
   * lowercase). When a policy is created, the first policy version is v1.
   */
  versionId?: string;
  /** Specifies whether the policy version is set as the policy's default version. */
  isDefaultVersion?: boolean;
  /** The date and time, in ISO 8601 date-time format, when the policy version was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyVersionSchema: Schema<PolicyVersion> = s.object<PolicyVersion>(
  {
    document: s.optional(s.string()),
    versionId: s.optional(s.string()),
    isDefaultVersion: s.optional(s.boolean()),
    createDate: s.optional(s.dateTime()),
    _keysMap: {
      document: "Document",
      versionId: "VersionId",
      isDefaultVersion: "IsDefaultVersion",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
