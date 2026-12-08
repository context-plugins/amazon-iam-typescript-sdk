import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Group = {
  /**
   * The path to the group. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path: string;
  /** The friendly name that identifies the group. */
  groupName: string;
  /**
   * The stable and unique string identifying the group. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  groupId: string;
  /**
   * The Amazon Resource Name (ARN) specifying the group. For more information about ARNs and how to
   * use them in policies, see IAM identifiers in the IAM User Guide.
   */
  arn: string;
  /** The date and time, in ISO 8601 date-time format, when the group was created. */
  createDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    path: s.string(),
    groupName: s.string(),
    groupId: s.string(),
    arn: s.string(),
    createDate: s.dateTime(),
    _keysMap: {
      path: "Path",
      groupName: "GroupName",
      groupId: "GroupId",
      arn: "Arn",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
