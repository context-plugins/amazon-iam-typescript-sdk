import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyDescriptorTypeSchema, type PolicyDescriptorType } from "./policy-descriptor-type.js";
import { stsTagSchema, type StsTag } from "./sts-tag.js";

export type ActionGetFederationTokenRequest = {
  /** @default "GetFederationToken" */
  action?: "GetFederationToken";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The name of the federated user. The name is used as an identifier for the temporary security
   * credentials (such as Bob). For example, you can reference the federated user name in a
   * resource-based policy, such as in an Amazon S3 bucket policy. The regex used to validate this
   * parameter is a string of characters consisting of upper- and lower-case alphanumeric characters
   * with no spaces. You can also include underscores or any of the following characters: =,.@-
   */
  name: string;
  /**
   * An IAM policy in JSON format that you want to use as an inline session policy. You must pass an
   * inline or managed session policy to this operation. You can pass a single JSON policy document
   * to use as an inline session policy. You can also specify up to 10 managed policy Amazon
   * Resource Names (ARNs) to use as managed session policies. This parameter is optional. However,
   * if you do not pass any session policies, then the resulting federated user session has no
   * permissions. When you pass session policies, the session permissions are the intersection of
   * the IAM user policies and the session polic
   */
  policy?: string;
  /**
   * The Amazon Resource Names (ARNs) of the IAM managed policies that you want to use as a managed
   * session policy. The policies must exist in the same account as the IAM user that is requesting
   * federated access. You must pass an inline or managed session policy to this operation. You can
   * pass a single JSON policy document to use as an inline session policy. You can also specify up
   * to 10 managed policy Amazon Resource Names (ARNs) to use as managed session policies. The
   * plaintext that you use for both inline and managed session policies can't exceed 2,048
   * characters. You can provide up to 10 manage
   */
  policyArns?: PolicyDescriptorType[];
  /**
   * The duration, in seconds, that the session should last. Acceptable durations for federation
   * sessions range from 900 seconds (15 minutes) to 129,600 seconds (36 hours), with 43,200 seconds
   * (12 hours) as the default. Sessions obtained using root user credentials are restricted to a
   * maximum of 3,600 seconds (one hour). If the specified duration is longer than one hour, the
   * session obtained by using root user credentials defaults to one hour.
   */
  durationSeconds?: number;
  /**
   * A list of session tags. Each session tag consists of a key name and an associated value. For
   * more information about session tags, see Passing Session Tags in STS in the IAM User Guide.
   * This parameter is optional. You can pass up to 50 session tags. The plaintext session tag keys
   * can’t exceed 128 characters and the values can’t exceed 256 characters. For these and
   * additional limits, see IAM and STS Character Limits in the IAM User Guide. An Amazon Web
   * Services conversion compresses the passed inline session policy, managed policy ARNs, and
   * session tags into a packed binary format that has a sep
   */
  tags?: StsTag[];
  minimumSessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetFederationTokenRequestSchema: Schema<ActionGetFederationTokenRequest> =
  s.object<ActionGetFederationTokenRequest>(
    {
      action: s.defaulted(s.literal("GetFederationToken"), "GetFederationToken"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      name: s.string(),
      policy: s.optional(s.string()),
      policyArns: s.optional(s.array(s.lazy(() => policyDescriptorTypeSchema))),
      durationSeconds: s.optional(s.int()),
      tags: s.optional(s.array(s.lazy(() => stsTagSchema))),
      minimumSessionTokenSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        policy: "Policy",
        policyArns: "PolicyArns",
        durationSeconds: "DurationSeconds",
        tags: "Tags",
        minimumSessionTokenSize: "MinimumSessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
