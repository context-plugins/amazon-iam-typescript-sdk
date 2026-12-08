import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateUserRequest = {
  /** @default "UpdateUser" */
  action?: "UpdateUser";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * Name of the user to update. If you're changing the name of the user, this is the original user
   * name. This parameter allows (through its regex pattern) a string of characters consisting of
   * upper and lowercase alphanumeric characters with no spaces. You can also include any of the
   * following characters: _+=,.@-
   */
  userName: string;
  /**
   * New path for the IAM user. Include this parameter only if you're changing the user's path. This
   * parameter allows (through its regex pattern) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In
   * addition, it can contain any ASCII character from the ! (\u0021) through the DEL character
   * (\u007F), including most punctuation characters, digits, and upper and lowercased letters.
   */
  newPath?: string;
  /**
   * New name for the user. Include this parameter only if you're changing the user's name. IAM
   * user, group, role, and policy names must be unique within the account. Names are not
   * distinguished by case. For example, you cannot create resources named both "MyResource" and
   * "myresource".
   */
  newUserName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateUserRequestSchema: Schema<ActionUpdateUserRequest> =
  s.object<ActionUpdateUserRequest>(
    {
      action: s.defaulted(s.literal("UpdateUser"), "UpdateUser"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      newPath: s.optional(s.string()),
      newUserName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        newPath: "NewPath",
        newUserName: "NewUserName",
      },
    },
    { additionalProperties: s.json() },
  );
