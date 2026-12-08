import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveUserFromGroupRequest = {
  /** @default "RemoveUserFromGroup" */
  action?: "RemoveUserFromGroup";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the group to update. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  groupName: string;
  /**
   * The name of the user to remove. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  userName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveUserFromGroupRequestSchema: Schema<ActionRemoveUserFromGroupRequest> =
  s.object<ActionRemoveUserFromGroupRequest>(
    {
      action: s.defaulted(s.literal("RemoveUserFromGroup"), "RemoveUserFromGroup"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      groupName: s.string(),
      userName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupName: "GroupName",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
