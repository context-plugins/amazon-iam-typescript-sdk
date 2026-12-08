import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSshPublicKeySchema, type StatusSshPublicKey } from "./status-ssh-public-key.js";

export type SshPublicKey = {
  /** The name of the IAM user associated with the SSH public key. */
  userName: string;
  /** The unique identifier for the SSH public key. */
  sshPublicKeyId: string;
  /** The MD5 message digest of the SSH public key. */
  fingerprint: string;
  /** The SSH public key. */
  sshPublicKeyBody: string;
  /**
   * The status of the SSH public key. Active means that the key can be used for authentication with
   * an CodeCommit repository. Inactive means that the key cannot be used.
   */
  status: StatusSshPublicKey;
  /** The date and time, in ISO 8601 date-time format, when the SSH public key was uploaded. */
  uploadDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sshPublicKeySchema: Schema<SshPublicKey> = s.object<SshPublicKey>(
  {
    userName: s.string(),
    sshPublicKeyId: s.string(),
    fingerprint: s.string(),
    sshPublicKeyBody: s.string(),
    status: statusSshPublicKeySchema,
    uploadDate: s.optional(s.dateTime()),
    _keysMap: {
      userName: "UserName",
      sshPublicKeyId: "SSHPublicKeyId",
      fingerprint: "Fingerprint",
      sshPublicKeyBody: "SSHPublicKeyBody",
      status: "Status",
      uploadDate: "UploadDate",
    },
  },
  { additionalProperties: s.json() },
);
