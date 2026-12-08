import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserRequest = {
  /**
   * The name of the user to delete. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  userName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserRequestSchema: Schema<DeleteUserRequest> = s.object<DeleteUserRequest>(
  {
    userName: s.string(),
    _keysMap: {
      userName: "UserName",
    },
  },
  { additionalProperties: s.json() },
);
