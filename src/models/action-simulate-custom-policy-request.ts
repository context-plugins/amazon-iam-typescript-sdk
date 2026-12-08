import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contextEntrySchema, type ContextEntry } from "./context-entry.js";
import {
  orderedOrganizationPolicyTypeSchema,
  type OrderedOrganizationPolicyType,
} from "./ordered-organization-policy-type.js";

export type ActionSimulateCustomPolicyRequest = {
  /** @default "SimulateCustomPolicy" */
  action?: "SimulateCustomPolicy";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * A list of policy documents to include in the simulation. Each document is specified as a string
   * containing the complete, valid JSON text of an IAM policy. Do not include any resource-based
   * policies in this parameter. Any resource-based policy must be submitted with the ResourcePolicy
   * parameter. The policies cannot be "scope-down" policies, such as you could include in a call to
   * GetFederationToken or one of the AssumeRole API operations. In other words, do not use policies
   * designed to restrict what a user can do while using the temporary credentials. The maximum
   * length of the policy document th
   */
  policyInputList: string[];
  /**
   * The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum
   * permissions that an IAM entity can have. You can input only one permissions boundary when you
   * pass a policy to this operation. For more information about permissions boundaries, see
   * Permissions boundaries for IAM entities in the IAM User Guide. The policy input is specified as
   * a string that contains the complete, valid JSON text of a permissions boundary policy. The
   * maximum length of the policy document that you can pass in this operation, including
   * whitespace, is listed below. To view the maximum charac
   */
  permissionsBoundaryPolicyInputList?: string[];
  /**
   * An ordered list of service control policies (SCPs) to include in the simulation. Each element
   * represents one level of an Organizations hierarchy, from the organization root to the account.
   * The simulator evaluates SCPs in the order that you provide, consistent with how Organizations
   * enforces SCPs. The first element must represent the organization root, and the last element
   * must represent the account. Any elements between them represent organizational units (OUs) in
   * descending order. Use this parameter to simulate the effect of an SCP hierarchy without calling
   * SimulatePrincipalPolicy.
   */
  orderedOrganizationPolicyInputList?: OrderedOrganizationPolicyType[];
  /**
   * A list of names of API operations to evaluate in the simulation. Each operation is evaluated
   * against each resource. Each operation must include the service identifier, such as
   * iam:CreateUser. This operation does not support using wildcards (*) in an action name.
   */
  actionNames: string[];
  /**
   * A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter
   * is not provided, then the value defaults to * (all resources). Each API in the ActionNames
   * parameter is evaluated for each resource in this list. The simulation determines the access
   * result (allowed or denied) of each combination and reports it in the response. You can simulate
   * resources that don't exist in your account. The simulation does not automatically retrieve
   * policies for the specified resources. If you want to include a resource policy in the
   * simulation, then you must include the policy as
   */
  resourceArns?: string[];
  /**
   * A resource-based policy to include in the simulation provided as a string. Each resource in the
   * simulation is treated as if it had this policy attached. You can include only one
   * resource-based policy in a simulation. The maximum length of the policy document that you can
   * pass in this operation, including whitespace, is listed below. To view the maximum character
   * counts of a managed policy with no whitespaces, see IAM and STS character quotas. The regex
   * pattern used to validate this parameter is a string of characters consisting of the following:
   * Any printable ASCII character ranging from the s
   */
  resourcePolicy?: string;
  /**
   * An ARN representing the Amazon Web Services account ID that specifies the owner of any
   * simulated resource that does not identify its owner in the resource ARN. Examples of resource
   * ARNs include an S3 bucket or object. If ResourceOwner is specified, it is also used as the
   * account owner of any ResourcePolicy included in the simulation. If the ResourceOwner parameter
   * is not specified, then the owner of the resources and the resource policy defaults to the
   * account of the identity provided in CallerArn. This parameter is required only if you specify a
   * resource-based policy and account that owns the
   */
  resourceOwner?: string;
  /**
   * The ARN of the IAM user, group, or role that you want to use as the simulated caller of the API
   * operations. CallerArn is required if you include a ResourcePolicy so that the policy's
   * Principal element has a value to use in evaluating the policy. You cannot specify the ARN of an
   * assumed role, federated user, or a service principal.
   */
  callerArn?: string;
  /**
   * A list of context keys and corresponding values for the simulation to use. Whenever a context
   * key is evaluated in one of the simulated IAM permissions policies, the corresponding value is
   * supplied.
   */
  contextEntries?: ContextEntry[];
  /**
   * Specifies the type of simulation to run. Different API operations that support resource-based
   * policies require different combinations of resources. By specifying the type of simulation to
   * run, you enable the policy simulator to enforce the presence of the required resources to
   * ensure reliable simulation results. If your simulation does not match one of the following
   * scenarios, then you can omit this parameter. The following list shows each of the supported
   * scenario values and the resources that you must define to run the simulation. Each of the
   * Amazon EC2 scenarios requires that you specify in
   */
  resourceHandlingOption?: string;
  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the
   * response. If additional items exist beyond the maximum you specify, the IsTruncated response
   * element is true. If you do not include this parameter, the number of items defaults to 100.
   * Note that IAM might return fewer results, even when there are more results available. In that
   * case, the IsTruncated response element returns true, and Marker contains a value to include in
   * the subsequent call that tells the service where to continue from.
   */
  maxItems?: number;
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSimulateCustomPolicyRequestSchema: Schema<ActionSimulateCustomPolicyRequest> =
  s.object<ActionSimulateCustomPolicyRequest>(
    {
      action: s.defaulted(s.literal("SimulateCustomPolicy"), "SimulateCustomPolicy"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      policyInputList: s.array(s.string()),
      permissionsBoundaryPolicyInputList: s.optional(s.array(s.string())),
      orderedOrganizationPolicyInputList: s.optional(
        s.array(s.lazy(() => orderedOrganizationPolicyTypeSchema)),
      ),
      actionNames: s.array(s.string()),
      resourceArns: s.optional(s.array(s.string())),
      resourcePolicy: s.optional(s.string()),
      resourceOwner: s.optional(s.string()),
      callerArn: s.optional(s.string()),
      contextEntries: s.optional(s.array(s.lazy(() => contextEntrySchema))),
      resourceHandlingOption: s.optional(s.string()),
      maxItems: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        policyInputList: "PolicyInputList",
        permissionsBoundaryPolicyInputList: "PermissionsBoundaryPolicyInputList",
        orderedOrganizationPolicyInputList: "OrderedOrganizationPolicyInputList",
        actionNames: "ActionNames",
        resourceArns: "ResourceArns",
        resourcePolicy: "ResourcePolicy",
        resourceOwner: "ResourceOwner",
        callerArn: "CallerArn",
        contextEntries: "ContextEntries",
        resourceHandlingOption: "ResourceHandlingOption",
        maxItems: "MaxItems",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
