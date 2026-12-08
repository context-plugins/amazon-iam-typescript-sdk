import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loginProfileSchema, type LoginProfile } from "./login-profile.js";

export type CreateLoginProfileResponse = {
  loginProfile: LoginProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLoginProfileResponseSchema: Schema<CreateLoginProfileResponse> =
  s.object<CreateLoginProfileResponse>(
    {
      loginProfile: loginProfileSchema,
      _keysMap: {
        loginProfile: "LoginProfile",
      },
    },
    { additionalProperties: s.json() },
  );
