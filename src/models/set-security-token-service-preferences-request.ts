import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalEndpointTokenVersionSchema,
  type GlobalEndpointTokenVersion,
} from "./global-endpoint-token-version.js";

export type SetSecurityTokenServicePreferencesRequest = {
  /**
   * The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web
   * Services Regions that are available by default. These tokens do not work in manually enabled
   * Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions. However,
   * version 2 tokens are longer and might affect systems where you temporarily store tokens. For
   * information, see Activating and deactivating STS in an Amazon Web Services Region in the IAM
   * User Guide.
   */
  globalEndpointTokenVersion: GlobalEndpointTokenVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setSecurityTokenServicePreferencesRequestSchema: Schema<SetSecurityTokenServicePreferencesRequest> =
  s.object<SetSecurityTokenServicePreferencesRequest>(
    {
      globalEndpointTokenVersion: globalEndpointTokenVersionSchema,
      _keysMap: {
        globalEndpointTokenVersion: "GlobalEndpointTokenVersion",
      },
    },
    { additionalProperties: s.json() },
  );
