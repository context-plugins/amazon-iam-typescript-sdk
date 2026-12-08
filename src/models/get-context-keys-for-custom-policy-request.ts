import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContextKeysForCustomPolicyRequest = {
  /**
   * A list of policies for which you want the list of context keys referenced in those policies.
   * Each document is specified as a string containing the complete, valid JSON text of an IAM
   * policy. The regex pattern used to validate this parameter is a string of characters consisting
   * of the following: Any printable ASCII character ranging from the space character (\u0020)
   * through the end of the ASCII character range The printable characters in the Basic Latin and
   * Latin-1 Supplement character set (through \u00FF) The special characters tab (\u0009), line
   * feed (\u000A), and carriage return (\u000D)
   */
  policyInputList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContextKeysForCustomPolicyRequestSchema: Schema<GetContextKeysForCustomPolicyRequest> =
  s.object<GetContextKeysForCustomPolicyRequest>(
    {
      policyInputList: s.array(s.string()),
      _keysMap: {
        policyInputList: "PolicyInputList",
      },
    },
    { additionalProperties: s.json() },
  );
