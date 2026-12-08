import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSamlProviderRequest = {
  /**
   * The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information
   * about. For more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web
   * Services General Reference.
   */
  samlProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSamlProviderRequestSchema: Schema<GetSamlProviderRequest> = s.object<GetSamlProviderRequest>(
  {
    samlProviderArn: s.string(),
    _keysMap: {
      samlProviderArn: "SAMLProviderArn",
    },
  },
  { additionalProperties: s.json() },
);
