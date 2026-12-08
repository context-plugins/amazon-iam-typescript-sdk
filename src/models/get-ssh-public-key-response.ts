import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sshPublicKeySchema, type SshPublicKey } from "./ssh-public-key.js";

export type GetSshPublicKeyResponse = {
  sshPublicKey?: SshPublicKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSshPublicKeyResponseSchema: Schema<GetSshPublicKeyResponse> =
  s.object<GetSshPublicKeyResponse>(
    {
      sshPublicKey: s.optional(s.lazy(() => sshPublicKeySchema)),
      _keysMap: {
        sshPublicKey: "SSHPublicKey",
      },
    },
    { additionalProperties: s.json() },
  );
