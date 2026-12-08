import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAccessKeyLastUsedRequest = {
  /**
   * The identifier of an access key. This parameter allows (through its regex pattern) a string of
   * characters that can consist of any upper or lowercased letter or digit.
   */
  accessKeyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccessKeyLastUsedRequestSchema: Schema<GetAccessKeyLastUsedRequest> =
  s.object<GetAccessKeyLastUsedRequest>(
    {
      accessKeyId: s.string(),
      _keysMap: {
        accessKeyId: "AccessKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
