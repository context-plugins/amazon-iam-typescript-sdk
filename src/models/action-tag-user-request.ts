import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionTagUserRequest = {
  /** @default "TagUser" */
  action?: "TagUser";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user to which you want to add tags. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The list of tags that you want to attach to the IAM user. Each tag consists of a key name and
   * an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTagUserRequestSchema: Schema<ActionTagUserRequest> = s.object<ActionTagUserRequest>(
  {
    action: s.defaulted(s.literal("TagUser"), "TagUser"),
    version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
    userName: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      action: "Action",
      version: "Version",
      userName: "UserName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
