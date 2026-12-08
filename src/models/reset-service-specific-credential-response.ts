import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceSpecificCredentialSchema,
  type ServiceSpecificCredential,
} from "./service-specific-credential.js";

export type ResetServiceSpecificCredentialResponse = {
  serviceSpecificCredential?: ServiceSpecificCredential;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetServiceSpecificCredentialResponseSchema: Schema<ResetServiceSpecificCredentialResponse> =
  s.object<ResetServiceSpecificCredentialResponse>(
    {
      serviceSpecificCredential: s.optional(s.lazy(() => serviceSpecificCredentialSchema)),
      _keysMap: {
        serviceSpecificCredential: "ServiceSpecificCredential",
      },
    },
    { additionalProperties: s.json() },
  );
