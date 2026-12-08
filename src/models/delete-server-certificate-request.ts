import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServerCertificateRequest = {
  /**
   * The name of the server certificate you want to delete. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  serverCertificateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServerCertificateRequestSchema: Schema<DeleteServerCertificateRequest> =
  s.object<DeleteServerCertificateRequest>(
    {
      serverCertificateName: s.string(),
      _keysMap: {
        serverCertificateName: "ServerCertificateName",
      },
    },
    { additionalProperties: s.json() },
  );
