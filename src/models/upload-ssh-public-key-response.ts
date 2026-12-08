import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sshPublicKeySchema, type SshPublicKey } from "./ssh-public-key.js";

export type UploadSshPublicKeyResponse = {
  sshPublicKey?: SshPublicKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadSshPublicKeyResponseSchema: Schema<UploadSshPublicKeyResponse> =
  s.object<UploadSshPublicKeyResponse>(
    {
      sshPublicKey: s.optional(s.lazy(() => sshPublicKeySchema)),
      _keysMap: {
        sshPublicKey: "SSHPublicKey",
      },
    },
    { additionalProperties: s.json() },
  );
