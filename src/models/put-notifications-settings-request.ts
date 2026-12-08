import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSettingSchema, type NotificationSetting } from "./notification-setting.js";

export type PutNotificationsSettingsRequest = {
  /** The unique identifier of the trust anchor. */
  trustAnchorId: string;
  /** A list of notification settings to be associated to the trust anchor. */
  notificationSettings: NotificationSetting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putNotificationsSettingsRequestSchema: Schema<PutNotificationsSettingsRequest> =
  s.object<PutNotificationsSettingsRequest>(
    {
      trustAnchorId: s.string(),
      notificationSettings: s.array(s.lazy(() => notificationSettingSchema)),
    },
    { additionalProperties: s.json() },
  );
