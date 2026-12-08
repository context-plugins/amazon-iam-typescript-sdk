import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetCallerIdentityRequest = {
  /** @default "GetCallerIdentity" */
  action?: "GetCallerIdentity";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetCallerIdentityRequestSchema: Schema<ActionGetCallerIdentityRequest> =
  s.object<ActionGetCallerIdentityRequest>(
    {
      action: s.defaulted(s.literal("GetCallerIdentity"), "GetCallerIdentity"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
