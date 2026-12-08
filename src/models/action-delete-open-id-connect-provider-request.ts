import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteOpenIdConnectProviderRequest = {
  /** @default "DeleteOpenIDConnectProvider" */
  action?: "DeleteOpenIDConnectProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The Amazon Resource Name (ARN) of the IAM OpenID Connect provider resource object to delete.
   * You can get a list of OpenID Connect provider resource ARNs by using the
   * ListOpenIDConnectProviders operation.
   */
  openIdConnectProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteOpenIdConnectProviderRequestSchema: Schema<ActionDeleteOpenIdConnectProviderRequest> =
  s.object<ActionDeleteOpenIdConnectProviderRequest>(
    {
      action: s.defaulted(s.literal("DeleteOpenIDConnectProvider"), "DeleteOpenIDConnectProvider"),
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
