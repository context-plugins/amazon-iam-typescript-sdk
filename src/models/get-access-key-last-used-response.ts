import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeyLastUsedSchema, type AccessKeyLastUsed } from "./access-key-last-used.js";

export type GetAccessKeyLastUsedResponse = {
  /** The name of the IAM user that owns this access key. */
  userName?: string;
  accessKeyLastUsed?: AccessKeyLastUsed;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessKeyLastUsedResponseSchema: Schema<GetAccessKeyLastUsedResponse> =
  s.object<GetAccessKeyLastUsedResponse>(
    {
      userName: s.optional(s.string()),
      accessKeyLastUsed: s.optional(s.lazy(() => accessKeyLastUsedSchema)),
      _keysMap: {
        userName: "UserName",
        accessKeyLastUsed: "AccessKeyLastUsed",
      },
    },
    { additionalProperties: s.json() },
  );
