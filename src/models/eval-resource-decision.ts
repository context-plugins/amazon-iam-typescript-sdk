import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The result of the simulation of the simulated API operation on the resource specified in
 * EvalResourceName.
 */
export const EvalResourceDecision = {
  Allowed: "allowed",
  ExplicitDeny: "explicitDeny",
  ImplicitDeny: "implicitDeny",
} as const;
export type EvalResourceDecision =
  | (typeof EvalResourceDecision)[keyof typeof EvalResourceDecision]
  | (string & {});

export const evalResourceDecisionSchema: EnumSchema<EvalResourceDecision> =
  s.enumOf<EvalResourceDecision>(EvalResourceDecision);
