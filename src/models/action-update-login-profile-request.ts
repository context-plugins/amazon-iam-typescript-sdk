import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateLoginProfileRequest = {
  /** @default "UpdateLoginProfile" */
  action?: "UpdateLoginProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the user whose password you want to update. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The new password for the specified IAM user. The regex pattern used to validate this parameter
   * is a string of characters consisting of the following: Any printable ASCII character ranging
   * from the space character (\u0020) through the end of the ASCII character range The printable
   * characters in the Basic Latin and Latin-1 Supplement character set (through \u00FF) The special
   * characters tab (\u0009), line feed (\u000A), and carriage return (\u000D) However, the format
   * can be further restricted by the account administrator by setting a password policy on the
   * Amazon Web Services account. For more
   */
  password?: string;
  /**
   * Allows this new password to be used only once by requiring the specified IAM user to set a new
   * password on next sign-in.
   */
  passwordResetRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateLoginProfileRequestSchema: Schema<ActionUpdateLoginProfileRequest> =
  s.object<ActionUpdateLoginProfileRequest>(
    {
      action: s.defaulted(s.literal("UpdateLoginProfile"), "UpdateLoginProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      password: s.optional(s.string()),
      passwordResetRequired: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        password: "Password",
        passwordResetRequired: "PasswordResetRequired",
      },
    },
    { additionalProperties: s.json() },
  );
