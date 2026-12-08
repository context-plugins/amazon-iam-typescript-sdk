import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceSpecificCredentialSchema,
  type ServiceSpecificCredential,
} from "./service-specific-credential.js";

export type CreateServiceSpecificCredentialResponse = {
  serviceSpecificCredential?: ServiceSpecificCredential;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createServiceSpecificCredentialResponseSchema: Schema<CreateServiceSpecificCredentialResponse> =
  s.object<CreateServiceSpecificCredentialResponse>(
    {
      serviceSpecificCredential: s.optional(s.lazy(() => serviceSpecificCredentialSchema)),
      _keysMap: {
        serviceSpecificCredential: "ServiceSpecificCredential",
      },
    },
    { additionalProperties: s.json() },
  );
