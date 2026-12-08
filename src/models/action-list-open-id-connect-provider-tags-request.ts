import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListOpenIdConnectProviderTagsRequest = {
  /** @default "ListOpenIDConnectProviderTags" */
  action?: "ListOpenIDConnectProviderTags";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of the OpenID Connect (OIDC) identity provider whose tags you want to see. This
   * parameter allows (through its regex pattern) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following
   * characters: _+=,.@-
   */
  openIdConnectProviderArn: string;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true. If you do not include this parameter, the number of items defaults to 100.
   * Note that IAM might return fewer results, even when there are more results available. In that
   * case, the IsTruncated response element returns true, and Marker contains a value to include in
   * the subsequent call that tells the service where to continue from.
   */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListOpenIdConnectProviderTagsRequestSchema: Schema<ActionListOpenIdConnectProviderTagsRequest> =
  s.object<ActionListOpenIdConnectProviderTagsRequest>(
    {
      action: s.defaulted(s.literal("ListOpenIDConnectProviderTags"), "ListOpenIDConnectProviderTags"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      openIdConnectProviderArn: s.string(),
      marker: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        openIdConnectProviderArn: "OpenIDConnectProviderArn",
        marker: "Marker",
        maxItems: "MaxItems",
      },
    },
    { additionalProperties: s.json() },
  );
