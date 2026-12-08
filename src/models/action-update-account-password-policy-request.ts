import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateAccountPasswordPolicyRequest = {
  /** @default "UpdateAccountPasswordPolicy" */
  action?: "UpdateAccountPasswordPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The minimum number of characters allowed in an IAM user password. If you do not specify a value
   * for this parameter, then the operation uses the default value of 6.
   */
  minimumPasswordLength?: number;
  /**
   * Specifies whether IAM user passwords must contain at least one of the following
   * non-alphanumeric characters: ! \@ # $ % ^ & * ( ) _ + - = [ ] { } | ' If you do not specify a
   * value for this parameter, then the operation uses the default value of false. The result is
   * that passwords do not require at least one symbol character.
   */
  requireSymbols?: boolean;
  /**
   * Specifies whether IAM user passwords must contain at least one numeric character (0 to 9). If
   * you do not specify a value for this parameter, then the operation uses the default value of
   * false. The result is that passwords do not require at least one numeric character.
   */
  requireNumbers?: boolean;
  /**
   * Specifies whether IAM user passwords must contain at least one uppercase character from the ISO
   * basic Latin alphabet (A to Z). If you do not specify a value for this parameter, then the
   * operation uses the default value of false. The result is that passwords do not require at least
   * one uppercase character.
   */
  requireUppercaseCharacters?: boolean;
  /**
   * Specifies whether IAM user passwords must contain at least one lowercase character from the ISO
   * basic Latin alphabet (a to z). If you do not specify a value for this parameter, then the
   * operation uses the default value of false. The result is that passwords do not require at least
   * one lowercase character.
   */
  requireLowercaseCharacters?: boolean;
  /**
   * Allows all IAM users in your account to use the Amazon Web Services Management Console to
   * change their own passwords. For more information, see Permitting IAM users to change their own
   * passwords in the IAM User Guide. If you do not specify a value for this parameter, then the
   * operation uses the default value of false. The result is that IAM users in the account do not
   * automatically have permissions to change their own password.
   */
  allowUsersToChangePassword?: boolean;
  /**
   * The number of days that an IAM user password is valid. If you do not specify a value for this
   * parameter, then the operation uses the default value of 0. The result is that IAM user
   * passwords never expire.
   */
  maxPasswordAge?: number;
  /**
   * Specifies the number of previous passwords that IAM users are prevented from reusing. If you do
   * not specify a value for this parameter, then the operation uses the default value of 0. The
   * result is that IAM users are not prevented from reusing previous passwords.
   */
  passwordReusePrevention?: number;
  /**
   * Prevents IAM users who are accessing the account via the Amazon Web Services Management Console
   * from setting a new console password after their password has expired. The IAM user cannot
   * access the console until an administrator resets the password. If you do not specify a value
   * for this parameter, then the operation uses the default value of false. The result is that IAM
   * users can change their passwords after they expire and continue to sign in as the user. In the
   * Amazon Web Services Management Console, the custom password policy option Allow users to change
   * their own password gives IAM users
   */
  hardExpiry?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateAccountPasswordPolicyRequestSchema: Schema<ActionUpdateAccountPasswordPolicyRequest> =
  s.object<ActionUpdateAccountPasswordPolicyRequest>(
    {
      action: s.defaulted(s.literal("UpdateAccountPasswordPolicy"), "UpdateAccountPasswordPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      minimumPasswordLength: s.optional(s.int()),
      requireSymbols: s.optional(s.boolean()),
      requireNumbers: s.optional(s.boolean()),
      requireUppercaseCharacters: s.optional(s.boolean()),
      requireLowercaseCharacters: s.optional(s.boolean()),
      allowUsersToChangePassword: s.optional(s.boolean()),
      maxPasswordAge: s.optional(s.int()),
      passwordReusePrevention: s.optional(s.int()),
      hardExpiry: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        minimumPasswordLength: "MinimumPasswordLength",
        requireSymbols: "RequireSymbols",
        requireNumbers: "RequireNumbers",
        requireUppercaseCharacters: "RequireUppercaseCharacters",
        requireLowercaseCharacters: "RequireLowercaseCharacters",
        allowUsersToChangePassword: "AllowUsersToChangePassword",
        maxPasswordAge: "MaxPasswordAge",
        passwordReusePrevention: "PasswordReusePrevention",
        hardExpiry: "HardExpiry",
      },
    },
    { additionalProperties: s.json() },
  );
