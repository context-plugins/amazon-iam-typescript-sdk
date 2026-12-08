import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustAnchorDetailSchema, type TrustAnchorDetail } from "./trust-anchor-detail.js";

export type TrustAnchorDetailResponse = {
  trustAnchor: TrustAnchorDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustAnchorDetailResponseSchema: Schema<TrustAnchorDetailResponse> =
  s.object<TrustAnchorDetailResponse>(
    {
      trustAnchor: trustAnchorDetailSchema,
    },
    { additionalProperties: s.json() },
  );
