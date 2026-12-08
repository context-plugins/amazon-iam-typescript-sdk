import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSettingSchema, type NotificationSetting } from "./notification-setting.js";
import { rolesanywhereTagSchema, type RolesanywhereTag } from "./rolesanywhere-tag.js";
import { sourceSchema, type Source } from "./source.js";

export type TrustanchorsRequest = {
  /** The name of the trust anchor. */
  name: string;
  source: Source;
  /** Specifies whether the trust anchor is enabled. */
  enabled?: boolean;
  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL
   * distribution points.
   */
  crlDpRevocationEnabled?: boolean;
  /** The tags to attach to the trust anchor. */
  tags?: RolesanywhereTag[];
  /** A list of notification settings to be associated to the trust anchor. */
  notificationSettings?: NotificationSetting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustanchorsRequestSchema: Schema<TrustanchorsRequest> = s.object<TrustanchorsRequest>(
  {
    name: s.string(),
    source: sourceSchema,
    enabled: s.optional(s.boolean()),
    crlDpRevocationEnabled: s.optional(s.boolean()),
    tags: s.optional(s.array(s.lazy(() => rolesanywhereTagSchema))),
    notificationSettings: s.optional(s.array(s.lazy(() => notificationSettingSchema))),
  },
  { additionalProperties: s.json() },
);
