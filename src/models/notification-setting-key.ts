import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationSettingKey = {
  /** The notification setting event to reset. */
  event: string;
  /** The specified channel of notification. */
  channel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSettingKeySchema: Schema<NotificationSettingKey> = s.object<NotificationSettingKey>(
  {
    event: s.string(),
    channel: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
