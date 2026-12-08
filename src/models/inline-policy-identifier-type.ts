import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachmentTypeSchema, type AttachmentType } from "./attachment-type.js";

export type InlinePolicyIdentifierType = {
  /** The name of the inline policy. */
  policyName: string;
  /** The type of IAM entity that the inline policy is attached to. */
  attachmentType: AttachmentType;
  /**
   * The name of the IAM user, group, or role that the inline policy is attached to. Wildcard
   * characters are supported to match multiple entities: use at most one * (matches any sequence of
   * characters, including none), and any number of ? (each matches exactly one character).
   */
  attachmentName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlinePolicyIdentifierTypeSchema: Schema<InlinePolicyIdentifierType> =
  s.object<InlinePolicyIdentifierType>(
    {
      policyName: s.string(),
      attachmentType: attachmentTypeSchema,
      attachmentName: s.string(),
      _keysMap: {
        policyName: "PolicyName",
        attachmentType: "AttachmentType",
        attachmentName: "AttachmentName",
      },
    },
    { additionalProperties: s.json() },
  );
