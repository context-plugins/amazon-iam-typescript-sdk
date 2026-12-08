import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { samlProviderListEntrySchema, type SamlProviderListEntry } from "./saml-provider-list-entry.js";

export type ListSamlProvidersResponse = {
  /**
   * The list of SAML provider resource objects defined in IAM for this Amazon Web Services account.
   */
  samlProviderList?: SamlProviderListEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSamlProvidersResponseSchema: Schema<ListSamlProvidersResponse> =
  s.object<ListSamlProvidersResponse>(
    {
      samlProviderList: s.optional(s.array(s.lazy(() => samlProviderListEntrySchema))),
      _keysMap: {
        samlProviderList: "SAMLProviderList",
      },
    },
    { additionalProperties: s.json() },
  );
