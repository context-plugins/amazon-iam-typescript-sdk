import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CredentialReportExpiredException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialReportExpiredExceptionSchema: Schema<CredentialReportExpiredException> =
  s.object<CredentialReportExpiredException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
