import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagRoleRequest = {
  /**
   * The name of the IAM role to which you want to add tags. This parameter accepts (through its
   * regex pattern) a string of characters that consist of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /**
   * The list of tags that you want to attach to the IAM role. Each tag consists of a key name and
   * an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagRoleRequestSchema: Schema<TagRoleRequest> = s.object<TagRoleRequest>(
  {
    roleName: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      roleName: "RoleName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
