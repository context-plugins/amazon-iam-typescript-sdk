import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetAccessKeyLastUsedRequest = {
  /** @default "GetAccessKeyLastUsed" */
  action?: "GetAccessKeyLastUsed";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The identifier of an access key. This parameter allows (through its regex pattern) a string of
   * characters that can consist of any upper or lowercased letter or digit.
   */
  accessKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAccessKeyLastUsedRequestSchema: Schema<ActionGetAccessKeyLastUsedRequest> =
  s.object<ActionGetAccessKeyLastUsedRequest>(
    {
      action: s.defaulted(s.literal("GetAccessKeyLastUsed"), "GetAccessKeyLastUsed"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      accessKeyId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        accessKeyId: "AccessKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
