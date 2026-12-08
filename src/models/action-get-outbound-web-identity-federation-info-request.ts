import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetOutboundWebIdentityFederationInfoRequest = {
  /** @default "GetOutboundWebIdentityFederationInfo" */
  action?: "GetOutboundWebIdentityFederationInfo";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetOutboundWebIdentityFederationInfoRequestSchema: Schema<ActionGetOutboundWebIdentityFederationInfoRequest> =
  s.object<ActionGetOutboundWebIdentityFederationInfoRequest>(
    {
      action: s.defaulted(
        s.literal("GetOutboundWebIdentityFederationInfo"),
        "GetOutboundWebIdentityFederationInfo",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
