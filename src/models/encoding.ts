import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the public key encoding format to use in the response. To retrieve the public key in
 * ssh-rsa format, use SSH. To retrieve the public key in PEM format, use PEM.
 */
export const Encoding = {
  Ssh: "SSH",
  Pem: "PEM",
} as const;
export type Encoding = (typeof Encoding)[keyof typeof Encoding] | (string & {});

export const encodingSchema: EnumSchema<Encoding> = s.enumOf<Encoding>(Encoding);
