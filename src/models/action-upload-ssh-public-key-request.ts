import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUploadSshPublicKeyRequest = {
  /** @default "UploadSSHPublicKey" */
  action?: "UploadSSHPublicKey";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the IAM user to associate the SSH public key with. This parameter allows (through
   * its regex pattern) a string of characters consisting of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  userName: string;
  /**
   * The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum
   * bit-length of the public key is 2048 bits. For example, you can generate a 2048-bit key, and
   * the resulting PEM file is 1679 bytes long. The regex pattern used to validate this parameter is
   * a string of characters consisting of the following: Any printable ASCII character ranging from
   * the space character (\u0020) through the end of the ASCII character range The printable
   * characters in the Basic Latin and Latin-1 Supplement character set (through \u00FF) The special
   * characters tab (\u0009), line feed (
   */
  sshPublicKeyBody: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUploadSshPublicKeyRequestSchema: Schema<ActionUploadSshPublicKeyRequest> =
  s.object<ActionUploadSshPublicKeyRequest>(
    {
      action: s.defaulted(s.literal("UploadSSHPublicKey"), "UploadSSHPublicKey"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      sshPublicKeyBody: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        sshPublicKeyBody: "SSHPublicKeyBody",
      },
    },
    { additionalProperties: s.json() },
  );
