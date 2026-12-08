import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagPolicyRequest = {
  /**
   * The ARN of the IAM customer managed policy to which you want to add tags. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  policyArn: string;
  /**
   * The list of tags that you want to attach to the IAM customer managed policy. Each tag consists
   * of a key name and an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagPolicyRequestSchema: Schema<TagPolicyRequest> = s.object<TagPolicyRequest>(
  {
    policyArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      policyArn: "PolicyArn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
