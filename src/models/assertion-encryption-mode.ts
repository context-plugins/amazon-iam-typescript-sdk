import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the encryption setting for the SAML provider. */
export const AssertionEncryptionMode = {
  Required: "Required",
  Allowed: "Allowed",
} as const;
export type AssertionEncryptionMode =
  | (typeof AssertionEncryptionMode)[keyof typeof AssertionEncryptionMode]
  | (string & {});

export const assertionEncryptionModeSchema: EnumSchema<AssertionEncryptionMode> =
  s.enumOf<AssertionEncryptionMode>(AssertionEncryptionMode);
