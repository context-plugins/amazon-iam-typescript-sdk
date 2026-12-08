import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateRoleRequest = {
  /** @default "CreateRole" */
  action?: "CreateRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The path to the role. For more information about paths, see IAM Identifiers in the IAM User
   * Guide. This parameter is optional. If it is not included, it defaults to a slash (/). This
   * parameter allows (through its regex pattern) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In
   * addition, it can contain any ASCII character from the ! (\u0021) through the DEL character
   * (\u007F), including most punctuation characters, digits, and upper and lowercased letters.
   */
  path?: string;
  /**
   * The name of the role to create. IAM user, group, role, and policy names must be unique within
   * the account. Names are not distinguished by case. For example, you cannot create resources
   * named both "MyResource" and "myresource". This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /**
   * The trust relationship policy document that grants an entity permission to assume the role. In
   * IAM, you must provide a JSON policy that has been converted to a string. However, for
   * CloudFormation templates formatted in YAML, you can provide the policy in JSON or YAML format.
   * CloudFormation always converts a YAML policy to JSON format before submitting it to IAM. The
   * regex pattern used to validate this parameter is a string of characters consisting of the
   * following: Any printable ASCII character ranging from the space character (\u0020) through the
   * end of the ASCII character range The printable
   */
  assumeRolePolicyDocument: string;
  /** A description of the role. */
  description?: string;
  /**
   * The maximum session duration (in seconds) that you want to set for the specified role. If you
   * do not specify a value for this setting, the default value of one hour is applied. This setting
   * can have a value from 1 hour to 12 hours. Anyone who assumes the role from the CLI or API can
   * use the DurationSeconds API parameter or the duration-seconds CLI parameter to request a longer
   * session. The MaxSessionDuration setting determines the maximum duration that can be requested
   * using the DurationSeconds parameter. If users don't specify a value for the DurationSeconds
   * parameter, their security credenti
   */
  maxSessionDuration?: number;
  /**
   * The ARN of the managed policy that is used to set the permissions boundary for the role. A
   * permissions boundary policy defines the maximum permissions that identity-based policies can
   * grant to an entity, but does not grant permissions. Permissions boundaries do not define the
   * maximum permissions that a resource-based policy can grant to an entity. To learn more, see
   * Permissions boundaries for IAM entities in the IAM User Guide. For more information about
   * policy types, see Policy types in the IAM User Guide.
   */
  permissionsBoundary?: string;
  /**
   * A list of tags that you want to attach to the new role. Each tag consists of a key name and an
   * associated value. For more information about tagging, see Tagging IAM resources in the IAM User
   * Guide. If any one of the tags is invalid or if you exceed the allowed maximum number of tags,
   * then the entire request fails and the resource is not created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateRoleRequestSchema: Schema<ActionCreateRoleRequest> =
  s.object<ActionCreateRoleRequest>(
    {
      action: s.defaulted(s.literal("CreateRole"), "CreateRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      path: s.optional(s.string()),
      roleName: s.string(),
      assumeRolePolicyDocument: s.string(),
      description: s.optional(s.string()),
      maxSessionDuration: s.optional(s.int()),
      permissionsBoundary: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        path: "Path",
        roleName: "RoleName",
        assumeRolePolicyDocument: "AssumeRolePolicyDocument",
        description: "Description",
        maxSessionDuration: "MaxSessionDuration",
        permissionsBoundary: "PermissionsBoundary",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
