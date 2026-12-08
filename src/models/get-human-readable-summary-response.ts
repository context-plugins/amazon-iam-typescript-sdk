import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { summaryStateSchema, type SummaryState } from "./summary-state.js";

export type GetHumanReadableSummaryResponse = {
  /**
   * Summary content in the specified locale. Summary content is non-empty only if the SummaryState
   * is AVAILABLE.
   */
  summaryContent?: string;
  /** The locale that this response was generated for. This maps to the input locale. */
  locale?: string;
  /**
   * State of summary generation. This generation process is asynchronous and this attribute
   * indicates the state of the generation process.
   */
  summaryState?: SummaryState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHumanReadableSummaryResponseSchema: Schema<GetHumanReadableSummaryResponse> =
  s.object<GetHumanReadableSummaryResponse>(
    {
      summaryContent: s.optional(s.string()),
      locale: s.optional(s.string()),
      summaryState: s.optional(s.lazy(() => summaryStateSchema)),
      _keysMap: {
        summaryContent: "SummaryContent",
        locale: "Locale",
        summaryState: "SummaryState",
      },
    },
    { additionalProperties: s.json() },
  );
