import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationSettingDetailSchema,
  type NotificationSettingDetail,
} from "./notification-setting-detail.js";
import { sourceSchema, type Source } from "./source.js";

export type TrustAnchorDetail = {
  /** The unique identifier of the trust anchor. */
  trustAnchorId?: string;
  /** The ARN of the trust anchor. */
  trustAnchorArn?: string;
  /** The name of the trust anchor. */
  name?: string;
  source?: Source;
  /** Indicates whether the trust anchor is enabled. */
  enabled?: boolean;
  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL
   * distribution points.
   */
  crlDpRevocationEnabled?: boolean;
  /** The ISO-8601 timestamp when the trust anchor was created. */
  createdAt?: string;
  /** The ISO-8601 timestamp when the trust anchor was last updated. */
  updatedAt?: string;
  /** A list of notification settings to be associated to the trust anchor. */
  notificationSettings?: NotificationSettingDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustAnchorDetailSchema: Schema<TrustAnchorDetail> = s.object<TrustAnchorDetail>(
  {
    trustAnchorId: s.optional(s.string()),
    trustAnchorArn: s.optional(s.string()),
    name: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    enabled: s.optional(s.boolean()),
    crlDpRevocationEnabled: s.optional(s.boolean()),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    notificationSettings: s.optional(s.array(s.lazy(() => notificationSettingDetailSchema))),
  },
  { additionalProperties: s.json() },
);
