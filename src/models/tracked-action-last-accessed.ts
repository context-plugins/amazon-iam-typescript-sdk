import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrackedActionLastAccessed = {
  /**
   * The name of the tracked action to which access was attempted. Tracked actions are actions that
   * report activity to IAM.
   */
  actionName?: string;
  lastAccessedEntity?: string;
  /**
   * The date and time, in ISO 8601 date-time format, when an authenticated entity most recently
   * attempted to access the tracked service. Amazon Web Services does not report unauthenticated
   * requests. This field is null if no IAM entities attempted to access the service within the
   * tracking period.
   */
  lastAccessedTime?: Date;
  /**
   * The Region from which the authenticated entity (user or role) last attempted to access the
   * tracked action. Amazon Web Services does not report unauthenticated requests. This field is
   * null if no IAM entities attempted to access the service within the tracking period.
   */
  lastAccessedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trackedActionLastAccessedSchema: Schema<TrackedActionLastAccessed> =
  s.object<TrackedActionLastAccessed>(
    {
      actionName: s.optional(s.string()),
      lastAccessedEntity: s.optional(s.string()),
      lastAccessedTime: s.optional(s.dateTime()),
      lastAccessedRegion: s.optional(s.string()),
      _keysMap: {
        actionName: "ActionName",
        lastAccessedEntity: "LastAccessedEntity",
        lastAccessedTime: "LastAccessedTime",
        lastAccessedRegion: "LastAccessedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
