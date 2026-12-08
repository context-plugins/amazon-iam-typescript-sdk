import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceSpecificCredentialMetadataSchema,
  type ServiceSpecificCredentialMetadata,
} from "./service-specific-credential-metadata.js";

export type ListServiceSpecificCredentialsResponse = {
  /** A list of structures that each contain details about a service-specific credential. */
  serviceSpecificCredentials?: ServiceSpecificCredentialMetadata[];
  /**
   * When IsTruncated is true, this element is present and contains the value to use for the Marker
   * parameter in a subsequent pagination request.
   */
  marker?: string;
  /**
   * A flag that indicates whether there are more items to return. If your results were truncated,
   * you can make a subsequent pagination request using the Marker request parameter to retrieve
   * more items.
   */
  isTruncated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listServiceSpecificCredentialsResponseSchema: Schema<ListServiceSpecificCredentialsResponse> =
  s.object<ListServiceSpecificCredentialsResponse>(
    {
      serviceSpecificCredentials: s.optional(s.array(s.lazy(() => serviceSpecificCredentialMetadataSchema))),
      marker: s.optional(s.string()),
      isTruncated: s.optional(s.boolean()),
      _keysMap: {
        serviceSpecificCredentials: "ServiceSpecificCredentials",
        marker: "Marker",
        isTruncated: "IsTruncated",
      },
    },
    { additionalProperties: s.json() },
  );
