import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGroupRequest = {
  /**
   * Name of the IAM group to update. If you're changing the name of the group, this is the original
   * name. This parameter allows (through its regex pattern) a string of characters consisting of
   * upper and lowercase alphanumeric characters with no spaces. You can also include any of the
   * following characters: _+=,.@-
   */
  groupName: string;
  /**
   * New path for the IAM group. Only include this if changing the group's path. This parameter
   * allows (through its regex pattern) a string of characters consisting of either a forward slash
   * (/) by itself or a string that must begin and end with forward slashes. In addition, it can
   * contain any ASCII character from the ! (\u0021) through the DEL character (\u007F), including
   * most punctuation characters, digits, and upper and lowercased letters.
   */
  newPath?: string;
  /**
   * New name for the IAM group. Only include this if changing the group's name. IAM user, group,
   * role, and policy names must be unique within the account. Names are not distinguished by case.
   * For example, you cannot create resources named both "MyResource" and "myresource".
   */
  newGroupName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupRequestSchema: Schema<UpdateGroupRequest> = s.object<UpdateGroupRequest>(
  {
    groupName: s.string(),
    newPath: s.optional(s.string()),
    newGroupName: s.optional(s.string()),
    _keysMap: {
      groupName: "GroupName",
      newPath: "NewPath",
      newGroupName: "NewGroupName",
    },
  },
  { additionalProperties: s.json() },
);
