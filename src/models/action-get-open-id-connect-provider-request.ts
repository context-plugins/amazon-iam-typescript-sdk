import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetOpenIdConnectProviderRequest = {
  /** @default "GetOpenIDConnectProvider" */
  action?: "GetOpenIDConnectProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionGetOpenIdConnectProviderRequestSchema: Schema<ActionGetOpenIdConnectProviderRequest> =
  s.object<ActionGetOpenIdConnectProviderRequest>(
    {
      action: s.defaulted(s.literal("GetOpenIDConnectProvider"), "GetOpenIDConnectProvider"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      openIdConnectProviderArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
