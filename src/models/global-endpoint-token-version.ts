import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services
 * Regions that are available by default. These tokens do not work in manually enabled Regions, such
 * as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However, version 2 tokens
 * are longer and might affect systems where you temporarily store tokens. For information, see
 * Activating and deactivating STS in an Amazon Web Services Region in the IAM User Guide.
 */
export const GlobalEndpointTokenVersion = {
  V1Token: "v1Token",
  V2Token: "v2Token",
} as const;
export type GlobalEndpointTokenVersion =
  | (typeof GlobalEndpointTokenVersion)[keyof typeof GlobalEndpointTokenVersion]
  | (string & {});

export const globalEndpointTokenVersionSchema: EnumSchema<GlobalEndpointTokenVersion> =
  s.enumOf<GlobalEndpointTokenVersion>(GlobalEndpointTokenVersion);
