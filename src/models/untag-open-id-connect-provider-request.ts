import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagOpenIdConnectProviderRequest = {
  /**
   * The ARN of the OIDC provider in IAM from which you want to remove tags. This parameter allows
   * (through its regex pattern) a string of characters consisting of upper and lowercase
   * alphanumeric characters with no spaces. You can also include any of the following characters:
   * _+=,.@-
   */
  openIdConnectProviderArn: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified OIDC provider.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagOpenIdConnectProviderRequestSchema: Schema<UntagOpenIdConnectProviderRequest> =
  s.object<UntagOpenIdConnectProviderRequest>(
    {
      openIdConnectProviderArn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
