import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type GetInstanceProfileResponse = {
  instanceProfile: InstanceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceProfileResponseSchema: Schema<GetInstanceProfileResponse> =
  s.object<GetInstanceProfileResponse>(
    {
      instanceProfile: instanceProfileSchema,
      _keysMap: {
        instanceProfile: "InstanceProfile",
      },
    },
    { additionalProperties: s.json() },
  );
