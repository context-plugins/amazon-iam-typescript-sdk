import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveClientIdFromOpenIdConnectProviderRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from.
   * You can get a list of OIDC provider ARNs by using the ListOpenIDConnectProviders operation. For
   * more information about ARNs, see Amazon Resource Names (ARNs) in the Amazon Web Services
   * General Reference.
   */
  openIdConnectProviderArn: string;
  /**
   * The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more
   * information about client IDs, see CreateOpenIDConnectProvider.
   */
  clientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeClientIdFromOpenIdConnectProviderRequestSchema: Schema<RemoveClientIdFromOpenIdConnectProviderRequest> =
  s.object<RemoveClientIdFromOpenIdConnectProviderRequest>(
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
