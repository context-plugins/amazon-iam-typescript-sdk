import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateOpenIdConnectProviderRequest = {
  /** @default "CreateOpenIDConnectProvider" */
  action?: "CreateOpenIDConnectProvider";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The URL of the identity provider. The URL must begin with https:// and should correspond to the
   * iss claim in the provider's OpenID Connect ID tokens. Per the OIDC standard, path components
   * are allowed but query parameters are not. Typically the URL consists of only a hostname, like
   * https://server.example.org or https://example.com. The URL should not contain a port number.
   * You cannot register the same provider multiple times in a single Amazon Web Services account.
   * If you try to submit a URL that has already been used for an OpenID Connect provider in the
   * Amazon Web Services account, you will
   */
  url: string;
  /**
   * Provides a list of client IDs, also known as audiences. When a mobile or web app registers with
   * an OpenID Connect provider, they establish a value that identifies the application. This is the
   * value that's sent as the client_id parameter on OAuth requests. You can register multiple
   * client IDs with the same provider. For example, you might have multiple applications that use
   * the same OIDC provider. You cannot register more than 100 client IDs with a single IAM OIDC
   * provider. There is no defined format for a client ID. The CreateOpenIDConnectProviderRequest
   * operation accepts client IDs up to 255
   */
  clientIdList?: string[];
  /**
   * A list of server certificate thumbprints for the OpenID Connect (OIDC) identity provider's
   * server certificates. Typically this list includes only one entry. However, IAM lets you have up
   * to five thumbprints for an OIDC provider. This lets you maintain multiple thumbprints if the
   * identity provider is rotating certificates. This parameter is optional. If it is not included,
   * IAM will retrieve and use the top intermediate certificate authority (CA) thumbprint of the
   * OpenID Connect identity provider server certificate. The server certificate thumbprint is the
   * hex-encoded SHA-1 hash value of the X.5
   */
  thumbprintList?: string[];
  /**
   * A list of tags that you want to attach to the new IAM OpenID Connect (OIDC) provider. Each tag
   * consists of a key name and an associated value. For more information about tagging, see Tagging
   * IAM resources in the IAM User Guide. If any one of the tags is invalid or if you exceed the
   * allowed maximum number of tags, then the entire request fails and the resource is not created.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateOpenIdConnectProviderRequestSchema: Schema<ActionCreateOpenIdConnectProviderRequest> =
  s.object<ActionCreateOpenIdConnectProviderRequest>(
    {
      action: s.defaulted(s.literal("CreateOpenIDConnectProvider"), "CreateOpenIDConnectProvider"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      url: s.string(),
      clientIdList: s.optional(s.array(s.string())),
      thumbprintList: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        url: "Url",
        clientIdList: "ClientIDList",
        thumbprintList: "ThumbprintList",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
