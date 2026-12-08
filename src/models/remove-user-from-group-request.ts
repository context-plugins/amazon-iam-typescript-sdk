import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveUserFromGroupRequest = {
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

export const removeUserFromGroupRequestSchema: Schema<RemoveUserFromGroupRequest> =
  s.object<RemoveUserFromGroupRequest>(
    {
      groupName: s.string(),
      userName: s.string(),
      _keysMap: {
        groupName: "GroupName",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
