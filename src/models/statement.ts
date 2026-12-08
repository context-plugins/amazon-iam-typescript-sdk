import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSchema, type Position } from "./position.js";
import { sourcePolicyTypeSchema, type SourcePolicyType } from "./source-policy-type.js";

export type Statement = {
  /** The identifier of the policy that was provided as an input. */
  sourcePolicyId?: string;
  /** The type of the policy. */
  sourcePolicyType?: SourcePolicyType;
  startPosition?: Position;
  endPosition?: Position;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statementSchema: Schema<Statement> = s.object<Statement>(
  {
    sourcePolicyId: s.optional(s.string()),
    sourcePolicyType: s.optional(s.lazy(() => sourcePolicyTypeSchema)),
    startPosition: s.optional(s.lazy(() => positionSchema)),
    endPosition: s.optional(s.lazy(() => positionSchema)),
    _keysMap: {
      sourcePolicyId: "SourcePolicyId",
      sourcePolicyType: "SourcePolicyType",
      startPosition: "StartPosition",
      endPosition: "EndPosition",
    },
  },
  { additionalProperties: s.json() },
);
