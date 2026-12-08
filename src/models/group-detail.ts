import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachedPolicySchema, type AttachedPolicy } from "./attached-policy.js";
import { policyDetailSchema, type PolicyDetail } from "./policy-detail.js";

export type GroupDetail = {
  /**
   * The path to the group. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path?: string;
  /** The friendly name that identifies the group. */
  groupName?: string;
  /**
   * The stable and unique string identifying the group. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  groupId?: string;
  arn?: string;
  /** The date and time, in ISO 8601 date-time format, when the group was created. */
  createDate?: Date;
  /** A list of the inline policies embedded in the group. */
  groupPolicyList?: PolicyDetail[];
  /** A list of the managed policies attached to the group. */
  attachedManagedPolicies?: AttachedPolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupDetailSchema: Schema<GroupDetail> = s.object<GroupDetail>(
  {
    path: s.optional(s.string()),
    groupName: s.optional(s.string()),
    groupId: s.optional(s.string()),
    arn: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    groupPolicyList: s.optional(s.array(s.lazy(() => policyDetailSchema))),
    attachedManagedPolicies: s.optional(s.array(s.lazy(() => attachedPolicySchema))),
    _keysMap: {
      path: "Path",
      groupName: "GroupName",
      groupId: "GroupId",
      arn: "Arn",
      createDate: "CreateDate",
      groupPolicyList: "GroupPolicyList",
      attachedManagedPolicies: "AttachedManagedPolicies",
    },
  },
  { additionalProperties: s.json() },
);
