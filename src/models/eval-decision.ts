import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the simulation. */
export const EvalDecision = {
  Allowed: "allowed",
  ExplicitDeny: "explicitDeny",
  ImplicitDeny: "implicitDeny",
} as const;
export type EvalDecision = (typeof EvalDecision)[keyof typeof EvalDecision] | (string & {});

export const evalDecisionSchema: EnumSchema<EvalDecision> = s.enumOf<EvalDecision>(EvalDecision);
