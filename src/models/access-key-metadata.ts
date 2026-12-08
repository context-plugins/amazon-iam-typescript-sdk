import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusAccessKeyMetadataSchema, type StatusAccessKeyMetadata } from "./status-access-key-metadata.js";

export type AccessKeyMetadata = {
  /** The name of the IAM user that the key is associated with. */
  userName?: string;
  /** The ID for this access key. */
  accessKeyId?: string;
  /**
   * The status of the access key. Active means that the key is valid for API calls; Inactive means
   * it is not.
   */
  status?: StatusAccessKeyMetadata;
  /** The date when the access key was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeyMetadataSchema: Schema<AccessKeyMetadata> = s.object<AccessKeyMetadata>(
  {
    userName: s.optional(s.string()),
    accessKeyId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAccessKeyMetadataSchema)),
    createDate: s.optional(s.dateTime()),
    _keysMap: {
      userName: "UserName",
      accessKeyId: "AccessKeyId",
      status: "Status",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
