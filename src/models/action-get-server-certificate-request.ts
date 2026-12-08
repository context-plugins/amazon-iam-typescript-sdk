import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetServerCertificateRequest = {
  /** @default "GetServerCertificate" */
  action?: "GetServerCertificate";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionGetServerCertificateRequestSchema: Schema<ActionGetServerCertificateRequest> =
  s.object<ActionGetServerCertificateRequest>(
    {
      action: s.defaulted(s.literal("GetServerCertificate"), "GetServerCertificate"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serverCertificateName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        serverCertificateName: "ServerCertificateName",
      },
    },
    { additionalProperties: s.json() },
  );
