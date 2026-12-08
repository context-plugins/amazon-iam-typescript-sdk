import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetAccountPasswordPolicyRequest = {
  /** @default "GetAccountPasswordPolicy" */
  action?: "GetAccountPasswordPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAccountPasswordPolicyRequestSchema: Schema<ActionGetAccountPasswordPolicyRequest> =
  s.object<ActionGetAccountPasswordPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetAccountPasswordPolicy"), "GetAccountPasswordPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
