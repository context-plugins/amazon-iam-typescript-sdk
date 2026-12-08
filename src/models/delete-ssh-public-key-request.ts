import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSshPublicKeyRequest = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSshPublicKeyRequestSchema: Schema<DeleteSshPublicKeyRequest> =
  s.object<DeleteSshPublicKeyRequest>(
    {
      userName: s.string(),
      sshPublicKeyId: s.string(),
      _keysMap: {
        userName: "UserName",
        sshPublicKeyId: "SSHPublicKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
