import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOpenIdConnectProviderRequest = {
  /**
   * The Amazon Resource Name (ARN) of the OIDC provider resource object in IAM to get information
   * for. You can get a list of OIDC provider resource ARNs by using the ListOpenIDConnectProviders
   * operation. For more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web
   * Services General Reference.
   */
  openIdConnectProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdConnectProviderRequestSchema: Schema<GetOpenIdConnectProviderRequest> =
  s.object<GetOpenIdConnectProviderRequest>(
    {
      openIdConnectProviderArn: s.string(),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
