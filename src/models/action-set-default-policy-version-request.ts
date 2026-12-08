import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetDefaultPolicyVersionRequest = {
  /** @default "SetDefaultPolicyVersion" */
  action?: "SetDefaultPolicyVersion";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionSetDefaultPolicyVersionRequestSchema: Schema<ActionSetDefaultPolicyVersionRequest> =
  s.object<ActionSetDefaultPolicyVersionRequest>(
    {
      action: s.defaulted(s.literal("SetDefaultPolicyVersion"), "SetDefaultPolicyVersion"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policyArn: s.string(),
      versionId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyArn: "PolicyArn",
        versionId: "VersionId",
      },
    },
    { additionalProperties: s.json() },
  );
