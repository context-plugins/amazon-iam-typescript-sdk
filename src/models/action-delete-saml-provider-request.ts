import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSamlProviderRequest = {
  /** @default "DeleteSAMLProvider" */
  action?: "DeleteSAMLProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The Amazon Resource Name (ARN) of the SAML provider to delete. */
  samlProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSamlProviderRequestSchema: Schema<ActionDeleteSamlProviderRequest> =
  s.object<ActionDeleteSamlProviderRequest>(
    {
      action: s.defaulted(s.literal("DeleteSAMLProvider"), "DeleteSAMLProvider"),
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
