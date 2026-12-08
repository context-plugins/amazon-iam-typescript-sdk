import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityInfoSchema, type EntityInfo } from "./entity-info.js";

export type EntityDetails = {
  entityInfo: EntityInfo;
  /**
   * The date and time, in ISO 8601 date-time format, when the authenticated entity last attempted
   * to access Amazon Web Services. Amazon Web Services does not report unauthenticated requests.
   * This field is null if no IAM entities attempted to access the service within the tracking
   * period.
   */
  lastAuthenticated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityDetailsSchema: Schema<EntityDetails> = s.object<EntityDetails>(
  {
    entityInfo: entityInfoSchema,
    lastAuthenticated: s.optional(s.dateTime()),
    _keysMap: {
      entityInfo: "EntityInfo",
      lastAuthenticated: "LastAuthenticated",
    },
  },
  { additionalProperties: s.json() },
);
