import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type CreateInstanceProfileResponse = {
  instanceProfile: InstanceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceProfileResponseSchema: Schema<CreateInstanceProfileResponse> =
  s.object<CreateInstanceProfileResponse>(
    {
      instanceProfile: instanceProfileSchema,
      _keysMap: {
        instanceProfile: "InstanceProfile",
      },
    },
    { additionalProperties: s.json() },
  );
