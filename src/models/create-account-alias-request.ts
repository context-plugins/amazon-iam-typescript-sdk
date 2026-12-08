import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAccountAliasRequest = {
  /**
   * The account alias to create. This parameter allows (through its regex pattern) a string of
   * characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with
   * a dash, nor can you have two dashes in a row.
   */
  accountAlias: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccountAliasRequestSchema: Schema<CreateAccountAliasRequest> =
  s.object<CreateAccountAliasRequest>(
    {
      accountAlias: s.string(),
      _keysMap: {
        accountAlias: "AccountAlias",
      },
    },
    { additionalProperties: s.json() },
  );
