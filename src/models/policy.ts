import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type Policy = {
  /** The friendly name (not ARN) identifying the policy. */
  policyName?: string;
  /**
   * The stable and unique string identifying the policy. For more information about IDs, see IAM
   * identifiers in the IAM User Guide.
   */
  policyId?: string;
  arn?: string;
  /**
   * The path to the policy. For more information about paths, see IAM identifiers in the IAM User
   * Guide.
   */
  path?: string;
  /** The identifier for the version of the policy that is set as the default version. */
  defaultVersionId?: string;
  /** The number of entities (users, groups, and roles) that the policy is attached to. */
  attachmentCount?: number;
  /**
   * The number of entities (users and roles) for which the policy is used to set the permissions
   * boundary. For more information about permissions boundaries, see Permissions boundaries for IAM
   * identities in the IAM User Guide.
   */
  permissionsBoundaryUsageCount?: number;
  /** Specifies whether the policy can be attached to an IAM user, group, or role. */
  isAttachable?: boolean;
  /**
   * A friendly description of the policy. This element is included in the response to the GetPolicy
   * operation. It is not included in the response to the ListPolicies operation.
   */
  description?: string;
  /** The date and time, in ISO 8601 date-time format, when the policy was created. */
  createDate?: Date;
  /**
   * The date and time, in ISO 8601 date-time format, when the policy was last updated. When a
   * policy has only one version, this field contains the date and time when the policy was created.
   * When a policy has more than one version, this field contains the date and time when the most
   * recent policy version was created.
   */
  updateDate?: Date;
  /**
   * A list of tags that are attached to the instance profile. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policySchema: Schema<Policy> = s.object<Policy>(
  {
    policyName: s.optional(s.string()),
    policyId: s.optional(s.string()),
    arn: s.optional(s.string()),
    path: s.optional(s.string()),
    defaultVersionId: s.optional(s.string()),
    attachmentCount: s.optional(s.int()),
    permissionsBoundaryUsageCount: s.optional(s.int()),
    isAttachable: s.optional(s.boolean()),
    description: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    updateDate: s.optional(s.dateTime()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      policyName: "PolicyName",
      policyId: "PolicyId",
      arn: "Arn",
      path: "Path",
      defaultVersionId: "DefaultVersionId",
      attachmentCount: "AttachmentCount",
      permissionsBoundaryUsageCount: "PermissionsBoundaryUsageCount",
      isAttachable: "IsAttachable",
      description: "Description",
      createDate: "CreateDate",
      updateDate: "UpdateDate",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
