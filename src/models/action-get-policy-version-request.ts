import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetPolicyVersionRequest = {
  /** @default "GetPolicyVersion" */
  action?: "GetPolicyVersion";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the managed policy that you want information about. For more
   * information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services General
   * Reference.
   */
  policyArn: string;
  /**
   * Identifies the policy version to retrieve. This parameter allows (through its regex pattern) a
   * string of characters that consists of the lowercase letter 'v' followed by one or two digits,
   * and optionally followed by a period '.' and a string of letters and digits.
   */
  versionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetPolicyVersionRequestSchema: Schema<ActionGetPolicyVersionRequest> =
  s.object<ActionGetPolicyVersionRequest>(
    {
      action: s.defaulted(s.literal("GetPolicyVersion"), "GetPolicyVersion"),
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
