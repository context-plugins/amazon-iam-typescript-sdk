import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSamlProviderResponse = {
  /** The Amazon Resource Name (ARN) of the SAML provider that was updated. */
  samlProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSamlProviderResponseSchema: Schema<UpdateSamlProviderResponse> =
  s.object<UpdateSamlProviderResponse>(
    {
      samlProviderArn: s.optional(s.string()),
      _keysMap: {
        samlProviderArn: "SAMLProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
