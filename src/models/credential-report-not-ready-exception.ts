import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CredentialReportNotReadyException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const credentialReportNotReadyExceptionSchema: Schema<CredentialReportNotReadyException> =
  s.object<CredentialReportNotReadyException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
