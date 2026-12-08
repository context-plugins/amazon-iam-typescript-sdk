import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SamlProviderListEntry = {
  /** The Amazon Resource Name (ARN) of the SAML provider. */
  arn?: string;
  /** The expiration date and time for the SAML provider. */
  validUntil?: Date;
  /** The date and time when the SAML provider was created. */
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samlProviderListEntrySchema: Schema<SamlProviderListEntry> = s.object<SamlProviderListEntry>(
  {
    arn: s.optional(s.string()),
    validUntil: s.optional(s.dateTime()),
    createDate: s.optional(s.dateTime()),
    _keysMap: {
      arn: "Arn",
      validUntil: "ValidUntil",
      createDate: "CreateDate",
    },
  },
  { additionalProperties: s.json() },
);
