import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetHumanReadableSummaryRequest = {
  /**
   * Arn of the entity to be summarized. At this time, the only supported entity type is
   * delegation-request
   */
  entityArn: string;
  /**
   * A string representing the locale to use for the summary generation. The supported locale
   * strings are based on the Supported languages of the Amazon Web Services Management Console .
   */
  locale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHumanReadableSummaryRequestSchema: Schema<GetHumanReadableSummaryRequest> =
  s.object<GetHumanReadableSummaryRequest>(
    {
      entityArn: s.string(),
      locale: s.optional(s.string()),
      _keysMap: {
        entityArn: "EntityArn",
        locale: "Locale",
      },
    },
    { additionalProperties: s.json() },
  );
