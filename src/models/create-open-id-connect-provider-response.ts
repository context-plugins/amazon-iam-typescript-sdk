import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateOpenIdConnectProviderResponse = {
  /**
   * The Amazon Resource Name (ARN) of the new IAM OpenID Connect provider that is created. For more
   * information, see OpenIDConnectProviderListEntry.
   */
  openIdConnectProviderArn?: string;
  /**
   * A list of tags that are attached to the new IAM OIDC provider. The returned list of tags is
   * sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM
   * User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOpenIdConnectProviderResponseSchema: Schema<CreateOpenIdConnectProviderResponse> =
  s.object<CreateOpenIdConnectProviderResponse>(
    {
      openIdConnectProviderArn: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
