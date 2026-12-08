import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedPermissionsBoundarySchema,
  type AttachedPermissionsBoundary,
} from "./attached-permissions-boundary.js";
import { tagSchema, type Tag } from "./tag.js";

export type User = {
  /**
   * The path to the user. For more information about paths, see IAM identifiers in the IAM User
   * Guide. The ARN of the policy used to set the permissions boundary for the user.
   */
  path: string;
  /** The friendly name identifying the user. */
  userName: string;
  /**
   * The stable and unique string identifying the user. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  userId: string;
  /**
   * The Amazon Resource Name (ARN) that identifies the user. For more information about ARNs and
   * how to use ARNs in policies, see IAM Identifiers in the IAM User Guide.
   */
  arn: string;
  /** The date and time, in ISO 8601 date-time format, when the user was created. */
  createDate: Date;
  /**
   * The date and time, in ISO 8601 date-time format, when the user's password was last used to sign
   * in to an Amazon Web Services website. For a list of Amazon Web Services websites that capture a
   * user's last sign-in time, see the Credential reports topic in the IAM User Guide. If a password
   * is used more than once in a five-minute span, only the first use is returned in this field. If
   * the field is null (no value), then it indicates that they never signed in with a password. This
   * can be because: The user never had a password. A password exists but has not been used since
   * IAM started tracking this in
   */
  passwordLastUsed?: Date;
  permissionsBoundary?: AttachedPermissionsBoundary;
  /**
   * A list of tags that are associated with the user. For more information about tagging, see
   * Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSchema: Schema<User> = s.object<User>(
  {
    path: s.string(),
    userName: s.string(),
    userId: s.string(),
    arn: s.string(),
    createDate: s.dateTime(),
    passwordLastUsed: s.optional(s.dateTime()),
    permissionsBoundary: s.optional(s.lazy(() => attachedPermissionsBoundarySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      path: "Path",
      userName: "UserName",
      userId: "UserId",
      arn: "Arn",
      createDate: "CreateDate",
      passwordLastUsed: "PasswordLastUsed",
      permissionsBoundary: "PermissionsBoundary",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
