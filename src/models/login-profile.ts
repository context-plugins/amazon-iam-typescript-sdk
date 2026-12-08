import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoginProfile = {
  /**
   * The name of the user, which can be used for signing in to the Amazon Web Services Management
   * Console.
   */
  userName: string;
  /** The date when the password for the user was created. */
  createDate: Date;
  /** Specifies whether the user is required to set a new password on next sign-in. */
  passwordResetRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loginProfileSchema: Schema<LoginProfile> = s.object<LoginProfile>(
  {
    userName: s.string(),
    createDate: s.dateTime(),
    passwordResetRequired: s.optional(s.boolean()),
    _keysMap: {
      userName: "UserName",
      createDate: "CreateDate",
      passwordResetRequired: "PasswordResetRequired",
    },
  },
  { additionalProperties: s.json() },
);
