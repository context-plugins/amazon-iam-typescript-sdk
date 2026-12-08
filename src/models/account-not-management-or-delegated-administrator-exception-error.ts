import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountNotManagementOrDelegatedAdministratorExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountNotManagementOrDelegatedAdministratorExceptionErrorSchema: Schema<AccountNotManagementOrDelegatedAdministratorExceptionError> =
  s.object<AccountNotManagementOrDelegatedAdministratorExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
