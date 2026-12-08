import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSamlProviderRequest = {
  /** The Amazon Resource Name (ARN) of the SAML provider to delete. */
  samlProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSamlProviderRequestSchema: Schema<DeleteSamlProviderRequest> =
  s.object<DeleteSamlProviderRequest>(
    {
      samlProviderArn: s.string(),
      _keysMap: {
        samlProviderArn: "SAMLProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
