import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGroupRequest = {
  /**
   * The name of the IAM group to delete. This parameter allows (through its regex pattern) a string
   * of characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  groupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGroupRequestSchema: Schema<DeleteGroupRequest> = s.object<DeleteGroupRequest>(
  {
    groupName: s.string(),
    _keysMap: {
      groupName: "GroupName",
    },
  },
  { additionalProperties: s.json() },
);
