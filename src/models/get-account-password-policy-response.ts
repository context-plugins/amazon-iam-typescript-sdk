import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { passwordPolicySchema, type PasswordPolicy } from "./password-policy.js";

export type GetAccountPasswordPolicyResponse = {
  passwordPolicy: PasswordPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountPasswordPolicyResponseSchema: Schema<GetAccountPasswordPolicyResponse> =
  s.object<GetAccountPasswordPolicyResponse>(
    {
      passwordPolicy: passwordPolicySchema,
      _keysMap: {
        passwordPolicy: "PasswordPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
