import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encodingSchema, type Encoding } from "./encoding.js";

export type GetSshPublicKeyRequest = {
  /**
   * The name of the IAM user associated with the SSH public key. This parameter allows (through its
   * regex pattern) a string of characters consisting of upper and lowercase alphanumeric characters
   * with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The unique identifier for the SSH public key. This parameter allows (through its regex pattern)
   * a string of characters that can consist of any upper or lowercased letter or digit.
   */
  sshPublicKeyId: string;
  /**
   * Specifies the public key encoding format to use in the response. To retrieve the public key in
   * ssh-rsa format, use SSH. To retrieve the public key in PEM format, use PEM.
   */
  encoding: Encoding;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSshPublicKeyRequestSchema: Schema<GetSshPublicKeyRequest> = s.object<GetSshPublicKeyRequest>(
  {
    userName: s.string(),
    sshPublicKeyId: s.string(),
    encoding: encodingSchema,
    _keysMap: {
      userName: "UserName",
      sshPublicKeyId: "SSHPublicKeyId",
      encoding: "Encoding",
    },
  },
  { additionalProperties: s.json() },
);
