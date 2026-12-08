import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteInstanceProfileRequest = {
  /** @default "DeleteInstanceProfile" */
  action?: "DeleteInstanceProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the instance profile to delete. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  instanceProfileName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteInstanceProfileRequestSchema: Schema<ActionDeleteInstanceProfileRequest> =
  s.object<ActionDeleteInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("DeleteInstanceProfile"), "DeleteInstanceProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      instanceProfileName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceProfileName: "InstanceProfileName",
      },
    },
    { additionalProperties: s.json() },
  );
