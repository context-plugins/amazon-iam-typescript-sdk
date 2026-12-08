import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedPermissionsBoundarySchema,
  type AttachedPermissionsBoundary,
} from "./attached-permissions-boundary.js";
import { attachedPolicySchema, type AttachedPolicy } from "./attached-policy.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";
import { policyDetailSchema, type PolicyDetail } from "./policy-detail.js";
import { roleLastUsedSchema, type RoleLastUsed } from "./role-last-used.js";
import { tagSchema, type Tag } from "./tag.js";

export type RoleDetail = {
  /**
   * The path to the role. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path?: string;
  /** The friendly name that identifies the role. */
  roleName?: string;
  /**
   * The stable and unique string identifying the role. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  roleId?: string;
  arn?: string;
  /** The date and time, in ISO 8601 date-time format, when the role was created. */
  createDate?: Date;
  /** The trust policy that grants permission to assume the role. */
  assumeRolePolicyDocument?: string;
  /** A list of instance profiles that contain this role. */
  instanceProfileList?: InstanceProfile[];
  /**
   * A list of inline policies embedded in the role. These policies are the role's access
   * (permissions) policies.
   */
  rolePolicyList?: PolicyDetail[];
  /**
   * A list of managed policies attached to the role. These policies are the role's access
   * (permissions) policies.
   */
  attachedManagedPolicies?: AttachedPolicy[];
  permissionsBoundary?: AttachedPermissionsBoundary;
  /**
   * A list of tags that are attached to the role. For more information about tagging, see Tagging
   * IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  roleLastUsed?: RoleLastUsed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleDetailSchema: Schema<RoleDetail> = s.object<RoleDetail>(
  {
    path: s.optional(s.string()),
    roleName: s.optional(s.string()),
    roleId: s.optional(s.string()),
    arn: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    assumeRolePolicyDocument: s.optional(s.string()),
    instanceProfileList: s.optional(s.array(s.lazy(() => instanceProfileSchema))),
    rolePolicyList: s.optional(s.array(s.lazy(() => policyDetailSchema))),
    attachedManagedPolicies: s.optional(s.array(s.lazy(() => attachedPolicySchema))),
    permissionsBoundary: s.optional(s.lazy(() => attachedPermissionsBoundarySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    roleLastUsed: s.optional(s.lazy(() => roleLastUsedSchema)),
    _keysMap: {
      path: "Path",
      roleName: "RoleName",
      roleId: "RoleId",
      arn: "Arn",
      createDate: "CreateDate",
      assumeRolePolicyDocument: "AssumeRolePolicyDocument",
      instanceProfileList: "InstanceProfileList",
      rolePolicyList: "RolePolicyList",
      attachedManagedPolicies: "AttachedManagedPolicies",
      permissionsBoundary: "PermissionsBoundary",
      tags: "Tags",
      roleLastUsed: "RoleLastUsed",
    },
  },
  { additionalProperties: s.json() },
);
