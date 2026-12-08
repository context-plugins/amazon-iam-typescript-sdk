import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetServerCertificateRequest = {
  /**
   * The name of the server certificate you want to retrieve information about. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  serverCertificateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServerCertificateRequestSchema: Schema<GetServerCertificateRequest> =
  s.object<GetServerCertificateRequest>(
    {
      serverCertificateName: s.string(),
      _keysMap: {
        serverCertificateName: "ServerCertificateName",
      },
    },
    { additionalProperties: s.json() },
  );
