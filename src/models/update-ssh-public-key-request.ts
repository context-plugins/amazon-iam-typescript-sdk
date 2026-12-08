import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantJnmtouSchema, type StatusVariantJnmtou } from "./status-variant-jnmtou.js";

export type UpdateSshPublicKeyRequest = {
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

export const updateSshPublicKeyRequestSchema: Schema<UpdateSshPublicKeyRequest> =
  s.object<UpdateSshPublicKeyRequest>(
    {
      userName: s.string(),
      sshPublicKeyId: s.string(),
      status: statusVariantJnmtouSchema,
      _keysMap: {
        userName: "UserName",
        sshPublicKeyId: "SSHPublicKeyId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
