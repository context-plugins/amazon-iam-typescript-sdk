import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PasswordPolicy = {
  /** Minimum length to require for IAM user passwords. */
  minimumPasswordLength?: number;
  /**
   * Specifies whether IAM user passwords must contain at least one of the following symbols: ! \@ #
   * $ % ^ & * ( ) _ + - = [ ] { } | '
   */
  requireSymbols?: boolean;
  /** Specifies whether IAM user passwords must contain at least one numeric character (0 to 9). */
  requireNumbers?: boolean;
  /**
   * Specifies whether IAM user passwords must contain at least one uppercase character (A to Z).
   */
  requireUppercaseCharacters?: boolean;
  /**
   * Specifies whether IAM user passwords must contain at least one lowercase character (a to z).
   */
  requireLowercaseCharacters?: boolean;
  /**
   * Specifies whether IAM users are allowed to change their own password. Gives IAM users
   * permissions to iam:ChangePassword for only their user and to the iam:GetAccountPasswordPolicy
   * action. This option does not attach a permissions policy to each user, rather the permissions
   * are applied at the account-level for all users by IAM.
   */
  allowUsersToChangePassword?: boolean;
  /**
   * Indicates whether passwords in the account expire. Returns true if MaxPasswordAge contains a
   * value greater than 0. Returns false if MaxPasswordAge is 0 or not present.
   */
  expirePasswords?: boolean;
  /** The number of days that an IAM user password is valid. */
  maxPasswordAge?: number;
  /** Specifies the number of previous passwords that IAM users are prevented from reusing. */
  passwordReusePrevention?: number;
  /**
   * Specifies whether IAM users are prevented from setting a new password via the Amazon Web
   * Services Management Console after their password has expired. The IAM user cannot access the
   * console until an administrator resets the password. IAM users with iam:ChangePassword
   * permission and active access keys can reset their own expired console password using the CLI or
   * API.
   */
  hardExpiry?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passwordPolicySchema: Schema<PasswordPolicy> = s.object<PasswordPolicy>(
  {
    minimumPasswordLength: s.optional(s.int()),
    requireSymbols: s.optional(s.boolean()),
    requireNumbers: s.optional(s.boolean()),
    requireUppercaseCharacters: s.optional(s.boolean()),
    requireLowercaseCharacters: s.optional(s.boolean()),
    allowUsersToChangePassword: s.optional(s.boolean()),
    expirePasswords: s.optional(s.boolean()),
    maxPasswordAge: s.optional(s.int()),
    passwordReusePrevention: s.optional(s.int()),
    hardExpiry: s.optional(s.boolean()),
    _keysMap: {
      minimumPasswordLength: "MinimumPasswordLength",
      requireSymbols: "RequireSymbols",
      requireNumbers: "RequireNumbers",
      requireUppercaseCharacters: "RequireUppercaseCharacters",
      requireLowercaseCharacters: "RequireLowercaseCharacters",
      allowUsersToChangePassword: "AllowUsersToChangePassword",
      expirePasswords: "ExpirePasswords",
      maxPasswordAge: "MaxPasswordAge",
      passwordReusePrevention: "PasswordReusePrevention",
      hardExpiry: "HardExpiry",
    },
  },
  { additionalProperties: s.json() },
);
