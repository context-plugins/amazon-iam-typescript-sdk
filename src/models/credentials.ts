import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Credentials = {
  /** The access key ID that identifies the temporary security credentials. */
  accessKeyId: string;
  /** The secret access key that can be used to sign requests. */
  secretAccessKey: string;
  /** The token that users must pass to the service API to use the temporary credentials. */
  sessionToken: string;
  /** The date on which the current credentials expire. */
  expiration: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialsSchema: Schema<Credentials> = s.object<Credentials>(
  {
    accessKeyId: s.string(),
    secretAccessKey: s.string(),
    sessionToken: s.string(),
    expiration: s.dateTime(),
    _keysMap: {
      accessKeyId: "AccessKeyId",
      secretAccessKey: "SecretAccessKey",
      sessionToken: "SessionToken",
      expiration: "Expiration",
    },
  },
  { additionalProperties: s.json() },
);
