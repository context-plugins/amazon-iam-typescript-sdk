import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EvalDecisionDetails = {
  Allowed: "allowed",
  ExplicitDeny: "explicitDeny",
  ImplicitDeny: "implicitDeny",
} as const;
export type EvalDecisionDetails =
  | (typeof EvalDecisionDetails)[keyof typeof EvalDecisionDetails]
  | (string & {});

export const evalDecisionDetailsSchema: EnumSchema<EvalDecisionDetails> =
  s.enumOf<EvalDecisionDetails>(EvalDecisionDetails);
