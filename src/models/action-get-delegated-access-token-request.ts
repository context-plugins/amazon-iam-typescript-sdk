import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetDelegatedAccessTokenRequest = {
  /** @default "GetDelegatedAccessToken" */
  action?: "GetDelegatedAccessToken";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The token to exchange for temporary Amazon Web Services credentials. This token must be valid
   * and unexpired at the time of the request.
   */
  tradeInToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetDelegatedAccessTokenRequestSchema: Schema<ActionGetDelegatedAccessTokenRequest> =
  s.object<ActionGetDelegatedAccessTokenRequest>(
    {
      action: s.defaulted(s.literal("GetDelegatedAccessToken"), "GetDelegatedAccessToken"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      tradeInToken: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        tradeInToken: "TradeInToken",
      },
    },
    { additionalProperties: s.json() },
  );
