import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { crlDetailSchema, type CrlDetail } from "./crl-detail.js";

export type CrlDetailResponse = {
  crl: CrlDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crlDetailResponseSchema: Schema<CrlDetailResponse> = s.object<CrlDetailResponse>(
  {
    crl: crlDetailSchema,
  },
  { additionalProperties: s.json() },
);
