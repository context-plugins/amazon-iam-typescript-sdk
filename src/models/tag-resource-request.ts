import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesanywhereTagSchema, type RolesanywhereTag } from "./rolesanywhere-tag.js";

export type TagResourceRequest = {
  /** The ARN of the resource. */
  resourceArn: string;
  /** The tags to attach to the resource. */
  tags: RolesanywhereTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => rolesanywhereTagSchema)),
  },
  { additionalProperties: s.json() },
);
