import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileDetailSchema, type ProfileDetail } from "./profile-detail.js";

export type ListProfilesResponse = {
  /**
   * A token that indicates where the output should continue from, if a previous request did not
   * show all results. To get the next results, make the request again with this value.
   */
  nextToken?: string;
  /** A list of profiles. */
  profiles?: ProfileDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfilesResponseSchema: Schema<ListProfilesResponse> = s.object<ListProfilesResponse>(
  {
    nextToken: s.optional(s.string()),
    profiles: s.optional(s.array(s.lazy(() => profileDetailSchema))),
  },
  { additionalProperties: s.json() },
);
