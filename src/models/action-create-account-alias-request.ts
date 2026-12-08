import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateAccountAliasRequest = {
  /** @default "CreateAccountAlias" */
  action?: "CreateAccountAlias";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The account alias to create. This parameter allows (through its regex pattern) a string of
   * characters consisting of lowercase letters, digits, and dashes. You cannot start or finish with
   * a dash, nor can you have two dashes in a row.
   */
  accountAlias: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateAccountAliasRequestSchema: Schema<ActionCreateAccountAliasRequest> =
  s.object<ActionCreateAccountAliasRequest>(
    {
      action: s.defaulted(s.literal("CreateAccountAlias"), "CreateAccountAlias"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      accountAlias: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        accountAlias: "AccountAlias",
      },
    },
    { additionalProperties: s.json() },
  );
