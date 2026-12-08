import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evalDecisionDetailsSchema, type EvalDecisionDetails } from "./eval-decision-details.js";
import { evalResourceDecisionSchema, type EvalResourceDecision } from "./eval-resource-decision.js";
import {
  permissionsBoundaryDecisionDetailSchema,
  type PermissionsBoundaryDecisionDetail,
} from "./permissions-boundary-decision-detail.js";
import { statementSchema, type Statement } from "./statement.js";

export type ResourceSpecificResult = {
  /** The name of the simulated resource, in Amazon Resource Name (ARN) format. */
  evalResourceName: string;
  /**
   * The result of the simulation of the simulated API operation on the resource specified in
   * EvalResourceName.
   */
  evalResourceDecision: EvalResourceDecision;
  /**
   * A list of the statements in the input policies that determine the result for this part of the
   * simulation. Remember that even if multiple statements allow the operation on the resource, if
   * any statement denies that operation, then the explicit deny overrides any allow. In addition,
   * the deny statement is the only entry included in the result.
   */
  matchedStatements?: Statement[];
  /**
   * A list of context keys that are required by the included input policies but that were not
   * provided by one of the input parameters. This list is used when a list of ARNs is included in
   * the ResourceArns parameter instead of "*". If you do not specify individual resources, by
   * setting ResourceArns to "*" or by not including the ResourceArns parameter, then any missing
   * context values are instead included under the EvaluationResults section. To discover the
   * context keys used by a set of policies, you can call GetContextKeysForCustomPolicy or
   * GetContextKeysForPrincipalPolicy.
   */
  missingContextValues?: string[];
  /**
   * Additional details about the results of the evaluation decision on a single resource. This
   * parameter is returned only for cross-account simulations. This parameter explains how each
   * policy type contributes to the resource-specific evaluation decision.
   */
  evalDecisionDetails?: Record<string, EvalDecisionDetails>;
  permissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSpecificResultSchema: Schema<ResourceSpecificResult> = s.object<ResourceSpecificResult>(
  {
    evalResourceName: s.string(),
    evalResourceDecision: evalResourceDecisionSchema,
    matchedStatements: s.optional(s.array(s.lazy(() => statementSchema))),
    missingContextValues: s.optional(s.array(s.string())),
    evalDecisionDetails: s.optional(
      s.record(
        s.string(),
        s.lazy(() => evalDecisionDetailsSchema),
      ),
    ),
    permissionsBoundaryDecisionDetail: s.optional(s.lazy(() => permissionsBoundaryDecisionDetailSchema)),
    _keysMap: {
      evalResourceName: "EvalResourceName",
      evalResourceDecision: "EvalResourceDecision",
      matchedStatements: "MatchedStatements",
      missingContextValues: "MissingContextValues",
      evalDecisionDetails: "EvalDecisionDetails",
      permissionsBoundaryDecisionDetail: "PermissionsBoundaryDecisionDetail",
    },
  },
  { additionalProperties: s.json() },
);
