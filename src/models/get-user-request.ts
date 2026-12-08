import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUserRequest = {
  /**
   * The name of the user to get information about. This parameter is optional. If it is not
   * included, it defaults to the user making the request. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserRequestSchema: Schema<GetUserRequest> = s.object<GetUserRequest>(
  {
    userName: s.optional(s.string()),
    _keysMap: {
      userName: "UserName",
    },
  },
  { additionalProperties: s.json() },
);
