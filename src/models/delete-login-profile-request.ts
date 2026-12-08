import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLoginProfileRequest = {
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

export const deleteLoginProfileRequestSchema: Schema<DeleteLoginProfileRequest> =
  s.object<DeleteLoginProfileRequest>(
    {
      userName: s.optional(s.string()),
      _keysMap: {
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
