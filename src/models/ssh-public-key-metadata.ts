import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSshPublicKeySchema, type StatusSshPublicKey } from "./status-ssh-public-key.js";

export type SshPublicKeyMetadata = {
  /** The name of the IAM user associated with the SSH public key. */
  userName: string;
  /** The unique identifier for the SSH public key. */
  sshPublicKeyId: string;
  /**
   * The status of the SSH public key. Active means that the key can be used for authentication with
   * an CodeCommit repository. Inactive means that the key cannot be used.
   */
  status: StatusSshPublicKey;
  /** The date and time, in ISO 8601 date-time format, when the SSH public key was uploaded. */
  uploadDate: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sshPublicKeyMetadataSchema: Schema<SshPublicKeyMetadata> = s.object<SshPublicKeyMetadata>(
  {
    userName: s.string(),
    sshPublicKeyId: s.string(),
    status: statusSshPublicKeySchema,
    uploadDate: s.dateTime(),
    _keysMap: {
      userName: "UserName",
      sshPublicKeyId: "SSHPublicKeyId",
      status: "Status",
      uploadDate: "UploadDate",
    },
  },
  { additionalProperties: s.json() },
);
