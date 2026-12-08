import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { signingCertificateSchema, type SigningCertificate } from "./signing-certificate.js";

export type UploadSigningCertificateResponse = {
  certificate: SigningCertificate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadSigningCertificateResponseSchema: Schema<UploadSigningCertificateResponse> =
  s.object<UploadSigningCertificateResponse>(
    {
      certificate: signingCertificateSchema,
      _keysMap: {
        certificate: "Certificate",
      },
    },
    { additionalProperties: s.json() },
  );
