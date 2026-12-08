import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evalDecisionDetailsSchema, type EvalDecisionDetails } from "./eval-decision-details.js";
import { evalDecisionSchema, type EvalDecision } from "./eval-decision.js";
import {
  organizationsDecisionDetailSchema,
  type OrganizationsDecisionDetail,
} from "./organizations-decision-detail.js";
import {
  permissionsBoundaryDecisionDetailSchema,
  type PermissionsBoundaryDecisionDetail,
} from "./permissions-boundary-decision-detail.js";
import { resourceSpecificResultSchema, type ResourceSpecificResult } from "./resource-specific-result.js";
import { statementSchema, type Statement } from "./statement.js";

export type EvaluationResult = {
  /** The name of the API operation tested on the indicated resource. */
  evalActionName: string;
  /**
   * The ARN template for the simulated resource type (for example,
   * arn:${Partition}:s3:::${BucketName}/${KeyName}), or * if no ARN format is defined for the
   * action. This is not a specific customer-provided resource ARN. To find the decision for a
   * specific resource, use ResourceSpecificResults. If you previously relied on EvalResourceName to
   * identify which specific resource a result applies to, you must now use the EvalResourceName
   * field within individual entries in ResourceSpecificResults instead.
   */
  evalResourceName?: string;
  /** The result of the simulation. */
  evalDecision: EvalDecision;
  /**
   * A list of the statements in the input policies that determine the result for this scenario.
   * Remember that even if multiple statements allow the operation on the resource, if only one
   * statement denies that operation, then the explicit deny overrides any allow. In addition, the
   * deny statement is the only entry included in the result. In the top-level result, this field
   * contains the union of matched statements across all requested resources. Only statements that
   * contributed to the reported decision are included. For per-resource matched statements, see
   * ResourceSpecificResults. This field doesn't
   */
  matchedStatements?: Statement[];
  /**
   * A list of context keys that are required by the included input policies but that were not
   * provided by one of the input parameters. This list is used when the resource in a simulation is
   * "*", either explicitly, or when the ResourceArns parameter blank. If you include a list of
   * resources, then any missing context values are instead included under the
   * ResourceSpecificResults section. To discover the context keys used by a set of policies, you
   * can call GetContextKeysForCustomPolicy or GetContextKeysForPrincipalPolicy. In the top-level
   * result, this field contains the deduplicated set of missing con
   */
  missingContextValues?: string[];
  organizationsDecisionDetail?: OrganizationsDecisionDetail;
  permissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail;
  /**
   * Additional details about the results of the cross-account evaluation decision. This parameter
   * is populated for only cross-account simulations. It contains a brief summary of how each policy
   * type contributes to the final evaluation decision. In the top-level result, this map reports
   * the most restrictive decision per policy type across all requested resources. If the simulation
   * evaluates policies within the same account and includes a resource ARN, then the parameter is
   * present but the response is empty. If the simulation evaluates policies within the same account
   * and specifies all resources (*)
   */
  evalDecisionDetails?: Record<string, EvalDecisionDetails>;
  /**
   * The individual results of the simulation of the API operation specified in EvalActionName on
   * each resource.
   */
  resourceSpecificResults?: ResourceSpecificResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationResultSchema: Schema<EvaluationResult> = s.object<EvaluationResult>(
  {
    evalActionName: s.string(),
    evalResourceName: s.optional(s.string()),
    evalDecision: evalDecisionSchema,
    matchedStatements: s.optional(s.array(s.lazy(() => statementSchema))),
    missingContextValues: s.optional(s.array(s.string())),
    organizationsDecisionDetail: s.optional(s.lazy(() => organizationsDecisionDetailSchema)),
    permissionsBoundaryDecisionDetail: s.optional(s.lazy(() => permissionsBoundaryDecisionDetailSchema)),
    evalDecisionDetails: s.optional(
      s.record(
        s.string(),
        s.lazy(() => evalDecisionDetailsSchema),
      ),
    ),
    resourceSpecificResults: s.optional(s.array(s.lazy(() => resourceSpecificResultSchema))),
    _keysMap: {
      evalActionName: "EvalActionName",
      evalResourceName: "EvalResourceName",
      evalDecision: "EvalDecision",
      matchedStatements: "MatchedStatements",
      missingContextValues: "MissingContextValues",
      organizationsDecisionDetail: "OrganizationsDecisionDetail",
      permissionsBoundaryDecisionDetail: "PermissionsBoundaryDecisionDetail",
      evalDecisionDetails: "EvalDecisionDetails",
      resourceSpecificResults: "ResourceSpecificResults",
    },
  },
  { additionalProperties: s.json() },
);
