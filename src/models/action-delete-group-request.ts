import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteGroupRequest = {
  /** @default "DeleteGroup" */
  action?: "DeleteGroup";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM group to delete. This parameter allows (through its regex pattern) a string
   * of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  groupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteGroupRequestSchema: Schema<ActionDeleteGroupRequest> =
  s.object<ActionDeleteGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteGroup"), "DeleteGroup"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      groupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
