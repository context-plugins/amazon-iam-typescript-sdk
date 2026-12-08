import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type GetOpenIdConnectProviderResponse = {
  /**
   * The URL that the IAM OIDC provider resource object is associated with. For more information,
   * see CreateOpenIDConnectProvider.
   */
  url?: string;
  /**
   * A list of client IDs (also known as audiences) that are associated with the specified IAM OIDC
   * provider resource object. For more information, see CreateOpenIDConnectProvider.
   */
  clientIdList?: string[];
  /**
   * A list of certificate thumbprints that are associated with the specified IAM OIDC provider
   * resource object. For more information, see CreateOpenIDConnectProvider.
   */
  thumbprintList?: string[];
  /**
   * The date and time when the IAM OIDC provider resource object was created in the Amazon Web
   * Services account.
   */
  createDate?: Date;
  /**
   * A list of tags that are attached to the specified IAM OIDC provider. The returned list of tags
   * is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM
   * User Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdConnectProviderResponseSchema: Schema<GetOpenIdConnectProviderResponse> =
  s.object<GetOpenIdConnectProviderResponse>(
    {
      url: s.optional(s.string()),
      clientIdList: s.optional(s.array(s.string())),
      thumbprintList: s.optional(s.array(s.string())),
      createDate: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        url: "Url",
        clientIdList: "ClientIDList",
        thumbprintList: "ThumbprintList",
        createDate: "CreateDate",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
