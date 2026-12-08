import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccessDetail = {
  /** The name of the service in which access was attempted. */
  serviceName: string;
  /**
   * The namespace of the service in which access was attempted. To learn the service namespace of a
   * service, see Actions, resources, and condition keys for Amazon Web Services services in the
   * Service Authorization Reference. Choose the name of the service to view details for that
   * service. In the first paragraph, find the service prefix. For example, (service prefix: a4b).
   * For more information about service namespaces, see Amazon Web Services service namespaces in
   * the Amazon Web Services General Reference.
   */
  serviceNamespace: string;
  /**
   * The Region where the last service access attempt occurred. This field is null if no principals
   * in the reported Organizations entity attempted to access the service within the tracking
   * period.
   */
  region?: string;
  /**
   * The path of the Organizations entity (root, organizational unit, or account) from which an
   * authenticated principal last attempted to access the service. Amazon Web Services does not
   * report unauthenticated requests. This field is null if no principals (IAM users, IAM roles, or
   * root user) in the reported Organizations entity attempted to access the service within the
   * tracking period.
   */
  entityPath?: string;
  /**
   * The date and time, in ISO 8601 date-time format, when an authenticated principal most recently
   * attempted to access the service. Amazon Web Services does not report unauthenticated requests.
   * This field is null if no principals in the reported Organizations entity attempted to access
   * the service within the tracking period.
   */
  lastAuthenticatedTime?: Date;
  /**
   * The number of accounts with authenticated principals (root user, IAM users, and IAM roles) that
   * attempted to access the service in the tracking period.
   */
  totalAuthenticatedEntities?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessDetailSchema: Schema<AccessDetail> = s.object<AccessDetail>(
  {
    serviceName: s.string(),
    serviceNamespace: s.string(),
    region: s.optional(s.string()),
    entityPath: s.optional(s.string()),
    lastAuthenticatedTime: s.optional(s.dateTime()),
    totalAuthenticatedEntities: s.optional(s.int()),
    _keysMap: {
      serviceName: "ServiceName",
      serviceNamespace: "ServiceNamespace",
      region: "Region",
      entityPath: "EntityPath",
      lastAuthenticatedTime: "LastAuthenticatedTime",
      totalAuthenticatedEntities: "TotalAuthenticatedEntities",
    },
  },
  { additionalProperties: s.json() },
);
