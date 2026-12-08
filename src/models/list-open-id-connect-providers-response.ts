import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openIdConnectProviderListEntrySchema,
  type OpenIdConnectProviderListEntry,
} from "./open-id-connect-provider-list-entry.js";

export type ListOpenIdConnectProvidersResponse = {
  /** The list of IAM OIDC provider resource objects defined in the Amazon Web Services account. */
  openIdConnectProviderList?: OpenIdConnectProviderListEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOpenIdConnectProvidersResponseSchema: Schema<ListOpenIdConnectProvidersResponse> =
  s.object<ListOpenIdConnectProvidersResponse>(
    {
      openIdConnectProviderList: s.optional(s.array(s.lazy(() => openIdConnectProviderListEntrySchema))),
      _keysMap: {
        openIdConnectProviderList: "OpenIDConnectProviderList",
      },
    },
    { additionalProperties: s.json() },
  );
