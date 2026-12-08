import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loginProfileSchema, type LoginProfile } from "./login-profile.js";

export type GetLoginProfileResponse = {
  loginProfile: LoginProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLoginProfileResponseSchema: Schema<GetLoginProfileResponse> =
  s.object<GetLoginProfileResponse>(
    {
      loginProfile: loginProfileSchema,
      _keysMap: {
        loginProfile: "LoginProfile",
      },
    },
    { additionalProperties: s.json() },
  );
