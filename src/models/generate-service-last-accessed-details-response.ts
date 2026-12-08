import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateServiceLastAccessedDetailsResponse = {
  /**
   * The JobId that you can use in the GetServiceLastAccessedDetails or
   * GetServiceLastAccessedDetailsWithEntities operations. The JobId returned by
   * GenerateServiceLastAccessedDetail must be used by the same role within a session, or by the
   * same user when used to call GetServiceLastAccessedDetail.
   */
  jobId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateServiceLastAccessedDetailsResponseSchema: Schema<GenerateServiceLastAccessedDetailsResponse> =
  s.object<GenerateServiceLastAccessedDetailsResponse>(
    {
      jobId: s.optional(s.string()),
      _keysMap: {
        jobId: "JobId",
      },
    },
    { additionalProperties: s.json() },
  );
