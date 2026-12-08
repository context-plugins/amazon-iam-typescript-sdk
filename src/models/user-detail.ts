import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedPermissionsBoundarySchema,
  type AttachedPermissionsBoundary,
} from "./attached-permissions-boundary.js";
import { attachedPolicySchema, type AttachedPolicy } from "./attached-policy.js";
import { policyDetailSchema, type PolicyDetail } from "./policy-detail.js";
import { tagSchema, type Tag } from "./tag.js";

export type UserDetail = {
  /**
   * The path to the user. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path?: string;
  /** The friendly name identifying the user. */
  userName?: string;
  /**
   * The stable and unique string identifying the user. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  userId?: string;
  arn?: string;
  /** The date and time, in ISO 8601 date-time format, when the user was created. */
  createDate?: Date;
  /** A list of the inline policies embedded in the user. */
  userPolicyList?: PolicyDetail[];
  /** A list of IAM groups that the user is in. */
  groupList?: string[];
  /** A list of the managed policies attached to the user. */
  attachedManagedPolicies?: AttachedPolicy[];
  permissionsBoundary?: AttachedPermissionsBoundary;
  /**
   * A list of tags that are associated with the user. For more information about tagging, see
   * Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDetailSchema: Schema<UserDetail> = s.object<UserDetail>(
  {
    path: s.optional(s.string()),
    userName: s.optional(s.string()),
    userId: s.optional(s.string()),
    arn: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    userPolicyList: s.optional(s.array(s.lazy(() => policyDetailSchema))),
    groupList: s.optional(s.array(s.string())),
    attachedManagedPolicies: s.optional(s.array(s.lazy(() => attachedPolicySchema))),
    permissionsBoundary: s.optional(s.lazy(() => attachedPermissionsBoundarySchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      path: "Path",
      userName: "UserName",
      userId: "UserId",
      arn: "Arn",
      createDate: "CreateDate",
      userPolicyList: "UserPolicyList",
      groupList: "GroupList",
      attachedManagedPolicies: "AttachedManagedPolicies",
      permissionsBoundary: "PermissionsBoundary",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
