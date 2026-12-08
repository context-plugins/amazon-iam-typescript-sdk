import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionTagSamlProviderRequest = {
  /** @default "TagSAMLProvider" */
  action?: "TagSAMLProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of the SAML identity provider in IAM to which you want to add tags. This parameter
   * allows (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  samlProviderArn: string;
  /**
   * The list of tags that you want to attach to the SAML identity provider in IAM. Each tag
   * consists of a key name and an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTagSamlProviderRequestSchema: Schema<ActionTagSamlProviderRequest> =
  s.object<ActionTagSamlProviderRequest>(
    {
      action: s.defaulted(s.literal("TagSAMLProvider"), "TagSAMLProvider"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      samlProviderArn: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        samlProviderArn: "SAMLProviderArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
