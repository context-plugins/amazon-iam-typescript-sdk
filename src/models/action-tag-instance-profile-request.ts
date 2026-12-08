import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionTagInstanceProfileRequest = {
  /** @default "TagInstanceProfile" */
  action?: "TagInstanceProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM instance profile to which you want to add tags. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  instanceProfileName: string;
  /**
   * The list of tags that you want to attach to the IAM instance profile. Each tag consists of a
   * key name and an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTagInstanceProfileRequestSchema: Schema<ActionTagInstanceProfileRequest> =
  s.object<ActionTagInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("TagInstanceProfile"), "TagInstanceProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      instanceProfileName: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceProfileName: "InstanceProfileName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
