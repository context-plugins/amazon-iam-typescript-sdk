import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetSamlProviderRequest = {
  /** @default "GetSAMLProvider" */
  action?: "GetSAMLProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the SAML provider resource object in IAM to get information
   * about. For more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web
   * Services General Reference.
   */
  samlProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetSamlProviderRequestSchema: Schema<ActionGetSamlProviderRequest> =
  s.object<ActionGetSamlProviderRequest>(
    {
      action: s.defaulted(s.literal("GetSAMLProvider"), "GetSAMLProvider"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      samlProviderArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        samlProviderArn: "SAMLProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
