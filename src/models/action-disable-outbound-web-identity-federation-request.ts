import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableOutboundWebIdentityFederationRequest = {
  /** @default "DisableOutboundWebIdentityFederation" */
  action?: "DisableOutboundWebIdentityFederation";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableOutboundWebIdentityFederationRequestSchema: Schema<ActionDisableOutboundWebIdentityFederationRequest> =
  s.object<ActionDisableOutboundWebIdentityFederationRequest>(
    {
      action: s.defaulted(
        s.literal("DisableOutboundWebIdentityFederation"),
        "DisableOutboundWebIdentityFederation",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
