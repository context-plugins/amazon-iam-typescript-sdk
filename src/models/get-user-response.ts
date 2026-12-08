import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type GetUserResponse = {
  user: User;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserResponseSchema: Schema<GetUserResponse> = s.object<GetUserResponse>(
  {
    user: userSchema,
    _keysMap: {
      user: "User",
    },
  },
  { additionalProperties: s.json() },
);
