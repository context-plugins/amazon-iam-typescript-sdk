import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableOutboundWebIdentityFederationRequest = {
  /** @default "EnableOutboundWebIdentityFederation" */
  action?: "EnableOutboundWebIdentityFederation";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableOutboundWebIdentityFederationRequestSchema: Schema<ActionEnableOutboundWebIdentityFederationRequest> =
  s.object<ActionEnableOutboundWebIdentityFederationRequest>(
    {
      action: s.defaulted(
        s.literal("EnableOutboundWebIdentityFederation"),
        "EnableOutboundWebIdentityFederation",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
