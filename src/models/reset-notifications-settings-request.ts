import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSettingKeySchema, type NotificationSettingKey } from "./notification-setting-key.js";

export type ResetNotificationsSettingsRequest = {
  /** The unique identifier of the trust anchor. */
  trustAnchorId: string;
  /**
   * A list of notification setting keys to reset. A notification setting key includes the event and
   * the channel.
   */
  notificationSettingKeys: NotificationSettingKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetNotificationsSettingsRequestSchema: Schema<ResetNotificationsSettingsRequest> =
  s.object<ResetNotificationsSettingsRequest>(
    {
      trustAnchorId: s.string(),
      notificationSettingKeys: s.array(s.lazy(() => notificationSettingKeySchema)),
    },
    { additionalProperties: s.json() },
  );
