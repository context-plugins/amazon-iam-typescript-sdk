import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileDetailSchema, type ProfileDetail } from "./profile-detail.js";

export type PutAttributeMappingResponse = {
  profile: ProfileDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAttributeMappingResponseSchema: Schema<PutAttributeMappingResponse> =
  s.object<PutAttributeMappingResponse>(
    {
      profile: profileDetailSchema,
    },
    { additionalProperties: s.json() },
  );
