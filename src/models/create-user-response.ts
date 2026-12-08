import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type CreateUserResponse = {
  user?: User;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserResponseSchema: Schema<CreateUserResponse> = s.object<CreateUserResponse>(
  {
    user: s.optional(s.lazy(() => userSchema)),
    _keysMap: {
      user: "User",
    },
  },
  { additionalProperties: s.json() },
);
