import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialsSchema, type Credentials } from "./credentials.js";

export type GetSessionTokenResponse = {
  credentials?: Credentials;
  sessionTokenUtilization?: number;
  sessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSessionTokenResponseSchema: Schema<GetSessionTokenResponse> =
  s.object<GetSessionTokenResponse>(
    {
      credentials: s.optional(s.lazy(() => credentialsSchema)),
      sessionTokenUtilization: s.optional(s.int()),
      sessionTokenSize: s.optional(s.int()),
      _keysMap: {
        credentials: "Credentials",
        sessionTokenUtilization: "SessionTokenUtilization",
        sessionTokenSize: "SessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
