import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rolesanywhereTagSchema, type RolesanywhereTag } from "./rolesanywhere-tag.js";

export type ListTagsForResourceResponse = {
  /** A list of tags attached to the resource. */
  tags?: RolesanywhereTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => rolesanywhereTagSchema))),
    },
    { additionalProperties: s.json() },
  );
