import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the SSH public key. Active means that the key can be used for authentication with
 * an CodeCommit repository. Inactive means that the key cannot be used.
 */
export const StatusSshPublicKey = {
  Active: "Active",
  Inactive: "Inactive",
  Expired: "Expired",
} as const;
export type StatusSshPublicKey = (typeof StatusSshPublicKey)[keyof typeof StatusSshPublicKey] | (string & {});

export const statusSshPublicKeySchema: EnumSchema<StatusSshPublicKey> =
  s.enumOf<StatusSshPublicKey>(StatusSshPublicKey);
