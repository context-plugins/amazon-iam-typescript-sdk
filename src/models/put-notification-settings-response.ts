import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustAnchorDetailSchema, type TrustAnchorDetail } from "./trust-anchor-detail.js";

export type PutNotificationSettingsResponse = {
  trustAnchor: TrustAnchorDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putNotificationSettingsResponseSchema: Schema<PutNotificationSettingsResponse> =
  s.object<PutNotificationSettingsResponse>(
    {
      trustAnchor: trustAnchorDetailSchema,
    },
    { additionalProperties: s.json() },
  );
