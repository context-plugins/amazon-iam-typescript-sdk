import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetAccessKeyInfoRequest = {
  /** @default "GetAccessKeyInfo" */
  action?: "GetAccessKeyInfo";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The identifier of an access key. This parameter allows (through its regex pattern) a string of
   * characters that can consist of any upper- or lowercase letter or digit.
   */
  accessKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetAccessKeyInfoRequestSchema: Schema<ActionGetAccessKeyInfoRequest> =
  s.object<ActionGetAccessKeyInfoRequest>(
    {
      action: s.defaulted(s.literal("GetAccessKeyInfo"), "GetAccessKeyInfo"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      accessKeyId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        accessKeyId: "AccessKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
