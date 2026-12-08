import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";
import { tagSchema, type Tag } from "./tag.js";

export type InstanceProfile = {
  /**
   * The path to the instance profile. For more information about paths, see IAM identifiers in the
   * IAM User Guide.
   */
  path: string;
  /** The name identifying the instance profile. */
  instanceProfileName: string;
  /**
   * The stable and unique string identifying the instance profile. For more information about IDs,
   * see IAM identifiers in the IAM User Guide.
   */
  instanceProfileId: string;
  /**
   * The Amazon Resource Name (ARN) specifying the instance profile. For more information about ARNs
   * and how to use them in policies, see IAM identifiers in the IAM User Guide.
   */
  arn: string;
  /** The date when the instance profile was created. */
  createDate: Date;
  /** The role associated with the instance profile. */
  roles: Role[];
  /**
   * A list of tags that are attached to the instance profile. For more information about tagging,
   * see Tagging IAM resources in the IAM User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceProfileSchema: Schema<InstanceProfile> = s.object<InstanceProfile>(
  {
    path: s.string(),
    instanceProfileName: s.string(),
    instanceProfileId: s.string(),
    arn: s.string(),
    createDate: s.dateTime(),
    roles: s.array(s.lazy(() => roleSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      path: "Path",
      instanceProfileName: "InstanceProfileName",
      instanceProfileId: "InstanceProfileId",
      arn: "Arn",
      createDate: "CreateDate",
      roles: "Roles",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
