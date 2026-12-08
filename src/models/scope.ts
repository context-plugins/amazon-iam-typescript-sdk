import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope to use for filtering the results. To list only Amazon Web Services managed policies,
 * set Scope to AWS. To list only the customer managed policies in your Amazon Web Services account,
 * set Scope to Local. This parameter is optional. If it is not included, or if it is set to All,
 * all policies are returned.
 */
export const Scope = {
  All: "All",
  Aws: "AWS",
  Local: "Local",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
