import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantJnmtouSchema, type StatusVariantJnmtou } from "./status-variant-jnmtou.js";

export type ActionUpdateSshPublicKeyRequest = {
  /** @default "UpdateSSHPublicKey" */
  action?: "UpdateSSHPublicKey";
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
  /**
   * The status to assign to the SSH public key. Active means that the key can be used for
   * authentication with an CodeCommit repository. Inactive means that the key cannot be used.
   */
  status: StatusVariantJnmtou;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateSshPublicKeyRequestSchema: Schema<ActionUpdateSshPublicKeyRequest> =
  s.object<ActionUpdateSshPublicKeyRequest>(
    {
      action: s.defaulted(s.literal("UpdateSSHPublicKey"), "UpdateSSHPublicKey"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      sshPublicKeyId: s.string(),
      status: statusVariantJnmtouSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
        sshPublicKeyId: "SSHPublicKeyId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
