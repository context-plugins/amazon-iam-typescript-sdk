import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSshPublicKeyRequest = {
  /** @default "DeleteSSHPublicKey" */
  action?: "DeleteSSHPublicKey";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionDeleteSshPublicKeyRequestSchema: Schema<ActionDeleteSshPublicKeyRequest> =
  s.object<ActionDeleteSshPublicKeyRequest>(
    {
      action: s.defaulted(s.literal("DeleteSSHPublicKey"), "DeleteSSHPublicKey"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      sshPublicKeyId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        sshPublicKeyId: "SSHPublicKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
