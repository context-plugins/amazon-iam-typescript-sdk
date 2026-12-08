import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverCertificateSchema, type ServerCertificate } from "./server-certificate.js";

export type GetServerCertificateResponse = {
  serverCertificate: ServerCertificate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getServerCertificateResponseSchema: Schema<GetServerCertificateResponse> =
  s.object<GetServerCertificateResponse>(
    {
      serverCertificate: serverCertificateSchema,
      _keysMap: {
        serverCertificate: "ServerCertificate",
      },
    },
    { additionalProperties: s.json() },
  );
