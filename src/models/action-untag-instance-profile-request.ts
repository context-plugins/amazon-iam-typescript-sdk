import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagInstanceProfileRequest = {
  /** @default "UntagInstanceProfile" */
  action?: "UntagInstanceProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM instance profile from which you want to remove tags. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  instanceProfileName: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified instance profile.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagInstanceProfileRequestSchema: Schema<ActionUntagInstanceProfileRequest> =
  s.object<ActionUntagInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("UntagInstanceProfile"), "UntagInstanceProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      instanceProfileName: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceProfileName: "InstanceProfileName",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
