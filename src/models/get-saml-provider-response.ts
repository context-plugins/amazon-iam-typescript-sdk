import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assertionEncryptionModeSchema, type AssertionEncryptionMode } from "./assertion-encryption-mode.js";
import { samlPrivateKeySchema, type SamlPrivateKey } from "./saml-private-key.js";
import { tagSchema, type Tag } from "./tag.js";

export type GetSamlProviderResponse = {
  /** The unique identifier assigned to the SAML provider. */
  samlProviderUuid?: string;
  /** The XML metadata document that includes information about an identity provider. */
  samlMetadataDocument?: string;
  /** The date and time when the SAML provider was created. */
  createDate?: Date;
  /** The expiration date and time for the SAML provider. */
  validUntil?: Date;
  /**
   * A list of tags that are attached to the specified IAM SAML provider. The returned list of tags
   * is sorted by tag key. For more information about tagging, see Tagging IAM resources in the IAM
   * User Guide.
   */
  tags?: Tag[];
  /** Specifies the encryption setting for the SAML provider. */
  assertionEncryptionMode?: AssertionEncryptionMode;
  /** The private key metadata for the SAML provider. */
  privateKeyList?: SamlPrivateKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSamlProviderResponseSchema: Schema<GetSamlProviderResponse> =
  s.object<GetSamlProviderResponse>(
    {
      samlProviderUuid: s.optional(s.string()),
      samlMetadataDocument: s.optional(s.string()),
      createDate: s.optional(s.dateTime()),
      validUntil: s.optional(s.dateTime()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      assertionEncryptionMode: s.optional(s.lazy(() => assertionEncryptionModeSchema)),
      privateKeyList: s.optional(s.array(s.lazy(() => samlPrivateKeySchema))),
      _keysMap: {
        samlProviderUuid: "SAMLProviderUUID",
        samlMetadataDocument: "SAMLMetadataDocument",
        createDate: "CreateDate",
        validUntil: "ValidUntil",
        tags: "Tags",
        assertionEncryptionMode: "AssertionEncryptionMode",
        privateKeyList: "PrivateKeyList",
      },
    },
    { additionalProperties: s.json() },
  );
