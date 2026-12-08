import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateGroupRequest = {
  /** @default "CreateGroup" */
  action?: "CreateGroup";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The path to the group. For more information about paths, see IAM identifiers in the IAM User
   * Guide. This parameter is optional. If it is not included, it defaults to a slash (/). This
   * parameter allows (through its regex pattern) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In
   * addition, it can contain any ASCII character from the ! (\u0021) through the DEL character
   * (\u007F), including most punctuation characters, digits, and upper and lowercased letters.
   */
  path?: string;
  /**
   * The name of the group to create. Do not include the path in this value. IAM user, group, role,
   * and policy names must be unique within the account. Names are not distinguished by case. For
   * example, you cannot create resources named both "MyResource" and "myresource".
   */
  groupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateGroupRequestSchema: Schema<ActionCreateGroupRequest> =
  s.object<ActionCreateGroupRequest>(
    {
      action: s.defaulted(s.literal("CreateGroup"), "CreateGroup"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      path: s.optional(s.string()),
      groupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        path: "Path",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
