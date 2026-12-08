import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AccessKey = {
  /** The name of the IAM user that the access key is associated with. */
  userName: string;
  /** The ID for this access key. */
  accessKeyId: string;
  /**
   * The status of the access key. Active means that the key is valid for API calls, while Inactive
   * means it is not.
   */
  status: Status;
  /** The secret key used to sign requests. */
  secretAccessKey: string;
  /** The date when the access key was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeySchema: Schema<AccessKey> = s.object<AccessKey>(
  {
    userName: s.string(),
    accessKeyId: s.string(),
    status: statusSchema,
    secretAccessKey: s.string(),
    createDate: s.optional(s.dateTime()),
    _keysMap: {
      userName: "UserName",
      accessKeyId: "AccessKeyId",
      status: "Status",
      secretAccessKey: "SecretAccessKey",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
