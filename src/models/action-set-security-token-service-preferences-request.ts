import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  globalEndpointTokenVersionSchema,
  type GlobalEndpointTokenVersion,
} from "./global-endpoint-token-version.js";

export type ActionSetSecurityTokenServicePreferencesRequest = {
  /** @default "SetSecurityTokenServicePreferences" */
  action?: "SetSecurityTokenServicePreferences";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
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

export const actionSetSecurityTokenServicePreferencesRequestSchema: Schema<ActionSetSecurityTokenServicePreferencesRequest> =
  s.object<ActionSetSecurityTokenServicePreferencesRequest>(
    {
      action: s.defaulted(
        s.literal("SetSecurityTokenServicePreferences"),
        "SetSecurityTokenServicePreferences",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      globalEndpointTokenVersion: globalEndpointTokenVersionSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        globalEndpointTokenVersion: "GlobalEndpointTokenVersion",
      },
    },
    { additionalProperties: s.json() },
  );
