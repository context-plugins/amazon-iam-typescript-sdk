import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedPermissionsBoundarySchema,
  type AttachedPermissionsBoundary,
} from "./attached-permissions-boundary.js";
import { roleLastUsedSchema, type RoleLastUsed } from "./role-last-used.js";
import { sourceRoleTemplateSchema, type SourceRoleTemplate } from "./source-role-template.js";
import { tagSchema, type Tag } from "./tag.js";

export type Role = {
  /**
   * The path to the role. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path: string;
  /** The friendly name that identifies the role. */
  roleName: string;
  /**
   * The stable and unique string identifying the role. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  roleId: string;
  /**
   * The Amazon Resource Name (ARN) specifying the role. For more information about ARNs and how to
   * use them in policies, see IAM identifiers in the IAM User Guide guide.
   */
  arn: string;
  /** The date and time, in ISO 8601 date-time format, when the role was created. */
  createDate: Date;
  /** The policy that grants an entity permission to assume the role. */
  assumeRolePolicyDocument?: string;
  /** A description of the role that you provide. */
  description?: string;
  /**
   * The maximum session duration (in seconds) for the specified role. Anyone who uses the CLI, or
   * API to assume the role can specify the duration using the optional DurationSeconds API
   * parameter or duration-seconds CLI parameter.
   */
  maxSessionDuration?: number;
  permissionsBoundary?: AttachedPermissionsBoundary;
  /**
   * A list of tags that are attached to the role. For more information about tagging, see Tagging
   * IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  roleLastUsed?: RoleLastUsed;
  sourceRoleTemplate?: SourceRoleTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleSchema: Schema<Role> = s.object<Role>(
  {
    path: s.string(),
    roleName: s.string(),
    roleId: s.string(),
    arn: s.string(),
    createDate: s.dateTime(),
    assumeRolePolicyDocument: s.optional(s.string()),
    description: s.optional(s.string()),
    maxSessionDuration: s.optional(s.int()),
    permissionsBoundary: s.optional(s.lazy(() => attachedPermissionsBoundarySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    roleLastUsed: s.optional(s.lazy(() => roleLastUsedSchema)),
    sourceRoleTemplate: s.optional(s.lazy(() => sourceRoleTemplateSchema)),
    _keysMap: {
      path: "Path",
      roleName: "RoleName",
      roleId: "RoleId",
      arn: "Arn",
      createDate: "CreateDate",
      assumeRolePolicyDocument: "AssumeRolePolicyDocument",
      description: "Description",
      maxSessionDuration: "MaxSessionDuration",
      permissionsBoundary: "PermissionsBoundary",
      tags: "Tags",
      roleLastUsed: "RoleLastUsed",
      sourceRoleTemplate: "SourceRoleTemplate",
    },
  },
  { additionalProperties: s.json() },
);
