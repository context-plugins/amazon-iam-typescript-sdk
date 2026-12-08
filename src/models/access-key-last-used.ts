import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessKeyLastUsed = {
  /**
   * The date and time, in ISO 8601 date-time format, when the access key was most recently used.
   * This field is null in the following situations: The user does not have an access key. An access
   * key exists but has not been used since IAM began tracking this information. There is no sign-in
   * data associated with the user.
   */
  lastUsedDate?: Date;
  /**
   * The name of the Amazon Web Services service with which this access key was most recently used.
   * The value of this field is "N/A" in the following situations: The user does not have an access
   * key. An access key exists but has not been used since IAM started tracking this information.
   * There is no sign-in data associated with the user.
   */
  serviceName: string;
  /**
   * The Amazon Web Services Region where this access key was most recently used. The value for this
   * field is "N/A" in the following situations: The user does not have an access key. An access key
   * exists but has not been used since IAM began tracking this information. There is no sign-in
   * data associated with the user. For more information about Amazon Web Services Regions, see
   * Regions and endpoints in the Amazon Web Services General Reference.
   */
  region: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessKeyLastUsedSchema: Schema<AccessKeyLastUsed> = s.object<AccessKeyLastUsed>(
  {
    lastUsedDate: s.optional(s.dateTime()),
    serviceName: s.string(),
    region: s.string(),
    _keysMap: {
      lastUsedDate: "LastUsedDate",
      serviceName: "ServiceName",
      region: "Region",
    },
  },
  { additionalProperties: s.json() },
);
