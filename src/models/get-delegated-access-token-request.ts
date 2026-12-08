import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDelegatedAccessTokenRequest = {
  /**
   * The token to exchange for temporary Amazon Web Services credentials. This token must be valid
   * and unexpired at the time of the request.
   */
  tradeInToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegatedAccessTokenRequestSchema: Schema<GetDelegatedAccessTokenRequest> =
  s.object<GetDelegatedAccessTokenRequest>(
    {
      tradeInToken: s.string(),
      _keysMap: {
        tradeInToken: "TradeInToken",
      },
    },
    { additionalProperties: s.json() },
  );
