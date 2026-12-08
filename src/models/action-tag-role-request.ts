import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionTagRoleRequest = {
  /** @default "TagRole" */
  action?: "TagRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionTagRoleRequestSchema: Schema<ActionTagRoleRequest> = s.object<ActionTagRoleRequest>(
  {
    action: s.defaulted(s.literal("TagRole"), "TagRole"),
    version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
    roleName: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      action: "Action",
      version: "Version",
      roleName: "RoleName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
