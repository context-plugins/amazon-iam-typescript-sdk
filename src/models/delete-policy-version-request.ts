import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePolicyVersionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM policy from which you want to delete a version. For
   * more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services
   * General Reference.
   */
  policyArn: string;
  /**
   * The policy version to delete. This parameter allows (through its regex pattern) a string of
   * characters that consists of the lowercase letter 'v' followed by one or two digits, and
   * optionally followed by a period '.' and a string of letters and digits. For more information
   * about managed policy versions, see Versioning for managed policies in the IAM User Guide.
   */
  versionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyVersionRequestSchema: Schema<DeletePolicyVersionRequest> =
  s.object<DeletePolicyVersionRequest>(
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
