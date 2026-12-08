import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationSettingDetail = {
  /** Indicates whether the notification setting is enabled. */
  enabled: boolean;
  /** The event to which this notification setting is applied. */
  event: string;
  /** The number of days before a notification event. */
  threshold?: number;
  /**
   * The specified channel of notification. IAM Roles Anywhere uses CloudWatch metrics, EventBridge,
   * and Health Dashboard to notify for an event. In the absence of a specific channel, IAM Roles
   * Anywhere applies this setting to 'ALL' channels.
   */
  channel?: string;
  /**
   * The principal that configured the notification setting. For default settings configured by IAM
   * Roles Anywhere, the value is rolesanywhere.amazonaws.com, and for customized notifications
   * settings, it is the respective account ID.
   */
  configuredBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSettingDetailSchema: Schema<NotificationSettingDetail> =
  s.object<NotificationSettingDetail>(
    {
      enabled: s.boolean(),
      event: s.string(),
      threshold: s.optional(s.int()),
      channel: s.optional(s.string()),
      configuredBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
