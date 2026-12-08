import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteOpenIdConnectProviderRequest = {
  /**
   * The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete.
   * You can get a list of OpenID Connect provider resource ARNs by using the
   * ListOpenIDConnectProviders operation.
   */
  openIdConnectProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteOpenIdConnectProviderRequestSchema: Schema<DeleteOpenIdConnectProviderRequest> =
  s.object<DeleteOpenIdConnectProviderRequest>(
    {
      openIdConnectProviderArn: s.string(),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
      },
    },
    { additionalProperties: s.json() },
  );
