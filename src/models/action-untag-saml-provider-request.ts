import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagSamlProviderRequest = {
  /** @default "UntagSAMLProvider" */
  action?: "UntagSAMLProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of the SAML identity provider in IAM from which you want to remove tags. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  samlProviderArn: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified SAML identity provider.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagSamlProviderRequestSchema: Schema<ActionUntagSamlProviderRequest> =
  s.object<ActionUntagSamlProviderRequest>(
    {
      action: s.defaulted(s.literal("UntagSAMLProvider"), "UntagSAMLProvider"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      samlProviderArn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        samlProviderArn: "SAMLProviderArn",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
