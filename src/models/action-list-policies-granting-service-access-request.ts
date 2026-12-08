import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListPoliciesGrantingServiceAccessRequest = {
  /** @default "ListPoliciesGrantingServiceAccess" */
  action?: "ListPoliciesGrantingServiceAccess";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * Use this parameter only when paginating results and only after you receive a response
   * indicating that the results are truncated. Set it to the value of the Marker element in the
   * response that you received to indicate where the next call should start.
   */
  marker?: string;
  /** The ARN of the IAM identity (user, group, or role) whose policies you want to list. */
  arn: string;
  /**
   * The service namespace for the Amazon Web Services services whose policies you want to list. To
   * learn the service namespace for a service, see Actions, resources, and condition keys for
   * Amazon Web Services services in the IAM User Guide. Choose the name of the service to view
   * details for that service. In the first paragraph, find the service prefix. For example,
   * (service prefix: a4b). For more information about service namespaces, see Amazon Web Services
   * service namespaces in the Amazon Web Services General Reference.
   */
  serviceNamespaces: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListPoliciesGrantingServiceAccessRequestSchema: Schema<ActionListPoliciesGrantingServiceAccessRequest> =
  s.object<ActionListPoliciesGrantingServiceAccessRequest>(
    {
      action: s.defaulted(
        s.literal("ListPoliciesGrantingServiceAccess"),
        "ListPoliciesGrantingServiceAccess",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      marker: s.optional(s.string()),
      arn: s.string(),
      serviceNamespaces: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        marker: "Marker",
        arn: "Arn",
        serviceNamespaces: "ServiceNamespaces",
      },
    },
    { additionalProperties: s.json() },
  );
