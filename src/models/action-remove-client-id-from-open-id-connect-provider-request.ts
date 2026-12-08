import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveClientIdFromOpenIdConnectProviderRequest = {
  /** @default "RemoveClientIDFromOpenIDConnectProvider" */
  action?: "RemoveClientIDFromOpenIDConnectProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionRemoveClientIdFromOpenIdConnectProviderRequestSchema: Schema<ActionRemoveClientIdFromOpenIdConnectProviderRequest> =
  s.object<ActionRemoveClientIdFromOpenIdConnectProviderRequest>(
    {
      action: s.defaulted(
        s.literal("RemoveClientIDFromOpenIDConnectProvider"),
        "RemoveClientIDFromOpenIDConnectProvider",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      openIdConnectProviderArn: s.string(),
      clientId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        clientId: "ClientID",
      },
    },
    { additionalProperties: s.json() },
  );
