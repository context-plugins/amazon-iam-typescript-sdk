import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { granularitySchema, type Granularity } from "./granularity.js";

export type ActionGenerateServiceLastAccessedDetailsRequest = {
  /** @default "GenerateServiceLastAccessedDetails" */
  action?: "GenerateServiceLastAccessedDetails";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The ARN of the IAM resource (user, group, role, or managed policy) used to generate information
   * about when the resource was last used in an attempt to access an Amazon Web Services service.
   */
  arn: string;
  /**
   * The level of detail that you want to generate. You can specify whether you want to generate
   * information about the last attempt to access services or actions. If you specify service-level
   * granularity, this operation generates only service data. If you specify action-level
   * granularity, it generates service and action data. If you don't include this optional
   * parameter, the operation generates service data.
   */
  granularity?: Granularity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGenerateServiceLastAccessedDetailsRequestSchema: Schema<ActionGenerateServiceLastAccessedDetailsRequest> =
  s.object<ActionGenerateServiceLastAccessedDetailsRequest>(
    {
      action: s.defaulted(
        s.literal("GenerateServiceLastAccessedDetails"),
        "GenerateServiceLastAccessedDetails",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      arn: s.string(),
      granularity: s.optional(s.lazy(() => granularitySchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        arn: "Arn",
        granularity: "Granularity",
      },
    },
    { additionalProperties: s.json() },
  );
