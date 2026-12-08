import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessKeySchema, type AccessKey } from "./access-key.js";

export type CreateAccessKeyResponse = {
  accessKey: AccessKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAccessKeyResponseSchema: Schema<CreateAccessKeyResponse> =
  s.object<CreateAccessKeyResponse>(
    {
      accessKey: accessKeySchema,
      _keysMap: {
        accessKey: "AccessKey",
      },
    },
    { additionalProperties: s.json() },
  );
