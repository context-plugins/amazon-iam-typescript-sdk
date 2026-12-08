import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddClientIdToOpenIdConnectProviderRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM OpenID Connect (OIDC) provider resource to add the
   * client ID to. You can get a list of OIDC provider ARNs by using the ListOpenIDConnectProviders
   * operation.
   */
  openIdConnectProviderArn: string;
  /** The client ID (also known as audience) to add to the IAM OpenID Connect provider resource. */
  clientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addClientIdToOpenIdConnectProviderRequestSchema: Schema<AddClientIdToOpenIdConnectProviderRequest> =
  s.object<AddClientIdToOpenIdConnectProviderRequest>(
    {
      openIdConnectProviderArn: s.string(),
      clientId: s.string(),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        clientId: "ClientID",
      },
    },
    { additionalProperties: s.json() },
  );
