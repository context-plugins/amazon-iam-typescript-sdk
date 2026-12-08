import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateOpenIdConnectProviderThumbprintRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to
   * update the thumbprint. You can get a list of OIDC provider ARNs by using the
   * ListOpenIDConnectProviders operation. For more information about ARNs, see Amazon Resource
   * Names (ARNs) in the Amazon Web Services General Reference.
   */
  openIdConnectProviderArn: string;
  /**
   * A list of certificate thumbprints that are associated with the specified IAM OpenID Connect
   * provider. For more information, see CreateOpenIDConnectProvider.
   */
  thumbprintList: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOpenIdConnectProviderThumbprintRequestSchema: Schema<UpdateOpenIdConnectProviderThumbprintRequest> =
  s.object<UpdateOpenIdConnectProviderThumbprintRequest>(
    {
      openIdConnectProviderArn: s.string(),
      thumbprintList: s.array(s.string()),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        thumbprintList: "ThumbprintList",
      },
    },
    { additionalProperties: s.json() },
  );
