import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteUserRequest = {
  /** @default "DeleteUser" */
  action?: "DeleteUser";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user to delete. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  userName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteUserRequestSchema: Schema<ActionDeleteUserRequest> =
  s.object<ActionDeleteUserRequest>(
    {
      action: s.defaulted(s.literal("DeleteUser"), "DeleteUser"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
