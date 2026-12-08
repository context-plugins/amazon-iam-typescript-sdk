import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetDefaultPolicyVersionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set. For
   * more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services
   * General Reference.
   */
  policyArn: string;
  /**
   * The version of the policy to set as the default (operative) version. For more information about
   * managed policy versions, see Versioning for managed policies in the IAM User Guide.
   */
  versionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setDefaultPolicyVersionRequestSchema: Schema<SetDefaultPolicyVersionRequest> =
  s.object<SetDefaultPolicyVersionRequest>(
    {
      policyArn: s.string(),
      versionId: s.string(),
      _keysMap: {
        policyArn: "PolicyArn",
        versionId: "VersionId",
      },
    },
    { additionalProperties: s.json() },
  );
