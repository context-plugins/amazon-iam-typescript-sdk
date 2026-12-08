import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateLoginProfileRequest = {
  /** @default "CreateLoginProfile" */
  action?: "CreateLoginProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user to create a password for. The user must already exist. This parameter
   * is optional. If no user name is included, it defaults to the principal making the request. When
   * you make this request with root user credentials, you must use an AssumeRoot session to omit
   * the user name. This parameter allows (through its regex pattern) a string of characters
   * consisting of upper and lowercase alphanumeric characters with no spaces. You can also include
   * any of the following characters: _+=,.@-
   */
  userName?: string;
  /**
   * The new password for the user. This parameter must be omitted when you make the request with an
   * AssumeRoot session. It is required in all other cases. The regex pattern that is used to
   * validate this parameter is a string of characters. That string can include almost any printable
   * ASCII character from the space (\u0020) through the end of the ASCII character range (\u00FF).
   * You can also include the tab (\u0009), line feed (\u000A), and carriage return (\u000D)
   * characters. Any of these characters are valid in a password. However, many tools, such as the
   * Amazon Web Services Management Console, mi
   */
  password?: string;
  /** Specifies whether the user is required to set a new password on next sign-in. */
  passwordResetRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateLoginProfileRequestSchema: Schema<ActionCreateLoginProfileRequest> =
  s.object<ActionCreateLoginProfileRequest>(
    {
      action: s.defaulted(s.literal("CreateLoginProfile"), "CreateLoginProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.optional(s.string()),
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
