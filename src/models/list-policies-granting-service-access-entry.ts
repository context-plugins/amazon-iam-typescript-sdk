import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyGrantingServiceAccessSchema,
  type PolicyGrantingServiceAccess,
} from "./policy-granting-service-access.js";

export type ListPoliciesGrantingServiceAccessEntry = {
  /**
   * The namespace of the service that was accessed. To learn the service namespace of a service,
   * see Actions, resources, and condition keys for Amazon Web Services services in the Service
   * Authorization Reference. Choose the name of the service to view details for that service. In
   * the first paragraph, find the service prefix. For example, (service prefix: a4b). For more
   * information about service namespaces, see Amazon Web Services service namespaces in the Amazon
   * Web Services General Reference.
   */
  serviceNamespace?: string;
  /** The PoliciesGrantingServiceAccess object that contains details about the policy. */
  policies?: PolicyGrantingServiceAccess[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPoliciesGrantingServiceAccessEntrySchema: Schema<ListPoliciesGrantingServiceAccessEntry> =
  s.object<ListPoliciesGrantingServiceAccessEntry>(
    {
      serviceNamespace: s.optional(s.string()),
      policies: s.optional(s.array(s.lazy(() => policyGrantingServiceAccessSchema))),
      _keysMap: {
        serviceNamespace: "ServiceNamespace",
        policies: "Policies",
      },
    },
    { additionalProperties: s.json() },
  );
