import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetCredentialReportRequest = {
  /** @default "GetCredentialReport" */
  action?: "GetCredentialReport";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetCredentialReportRequestSchema: Schema<ActionGetCredentialReportRequest> =
  s.object<ActionGetCredentialReportRequest>(
    {
      action: s.defaulted(s.literal("GetCredentialReport"), "GetCredentialReport"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
