import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationSetting = {
  /** Indicates whether the notification setting is enabled. */
  enabled: boolean;
  /** The event to which this notification setting is applied. */
  event: string;
  /**
   * The number of days before a notification event. This value is required for a notification
   * setting that is enabled.
   */
  threshold?: number;
  /**
   * The specified channel of notification. IAM Roles Anywhere uses CloudWatch metrics, EventBridge,
   * and Health Dashboard to notify for an event. In the absence of a specific channel, IAM Roles
   * Anywhere applies this setting to 'ALL' channels.
   */
  channel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSettingSchema: Schema<NotificationSetting> = s.object<NotificationSetting>(
  {
    enabled: s.boolean(),
    event: s.string(),
    threshold: s.optional(s.int()),
    channel: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
