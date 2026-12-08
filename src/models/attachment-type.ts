import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of IAM entity that the inline policy is attached to. */
export const AttachmentType = {
  User: "user",
  Group: "group",
  Role: "role",
} as const;
export type AttachmentType = (typeof AttachmentType)[keyof typeof AttachmentType] | (string & {});

export const attachmentTypeSchema: EnumSchema<AttachmentType> = s.enumOf<AttachmentType>(AttachmentType);
