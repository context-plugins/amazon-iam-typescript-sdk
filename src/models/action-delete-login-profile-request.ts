import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLoginProfileRequest = {
  /** @default "DeleteLoginProfile" */
  action?: "DeleteLoginProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user whose password you want to delete. This parameter is optional. If no user
   * name is included, it defaults to the principal making the request. When you make this request
   * with root user credentials, you must use an AssumeRoot session to omit the user name. This
   * parameter allows (through its regex pattern) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLoginProfileRequestSchema: Schema<ActionDeleteLoginProfileRequest> =
  s.object<ActionDeleteLoginProfileRequest>(
    {
      action: s.defaulted(s.literal("DeleteLoginProfile"), "DeleteLoginProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
