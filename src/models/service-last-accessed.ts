import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trackedActionLastAccessedSchema,
  type TrackedActionLastAccessed,
} from "./tracked-action-last-accessed.js";

export type ServiceLastAccessed = {
  /** The name of the service in which access was attempted. */
  serviceName: string;
  /**
   * The date and time, in ISO 8601 date-time format, when an authenticated entity most recently
   * attempted to access the service. Amazon Web Services does not report unauthenticated requests.
   * This field is null if no IAM entities attempted to access the service within the tracking
   * period.
   */
  lastAuthenticated?: Date;
  /**
   * The namespace of the service in which access was attempted. To learn the service namespace of a
   * service, see Actions, resources, and condition keys for Amazon Web Services services in the
   * Service Authorization Reference. Choose the name of the service to view details for that
   * service. In the first paragraph, find the service prefix. For example, (service prefix: a4b).
   * For more information about service namespaces, see Amazon Web Services Service Namespaces in
   * the Amazon Web Services General Reference.
   */
  serviceNamespace: string;
  /**
   * The ARN of the authenticated entity (user or role) that last attempted to access the service.
   * Amazon Web Services does not report unauthenticated requests. This field is null if no IAM
   * entities attempted to access the service within the tracking period.
   */
  lastAuthenticatedEntity?: string;
  /**
   * The Region from which the authenticated entity (user or role) last attempted to access the
   * service. Amazon Web Services does not report unauthenticated requests. This field is null if no
   * IAM entities attempted to access the service within the tracking period.
   */
  lastAuthenticatedRegion?: string;
  /**
   * The total number of authenticated principals (root user, IAM users, or IAM roles) that have
   * attempted to access the service. This field is null if no principals attempted to access the
   * service within the tracking period.
   */
  totalAuthenticatedEntities?: number;
  /**
   * An object that contains details about the most recent attempt to access a tracked action within
   * the service. This field is null if there no tracked actions or if the principal did not use the
   * tracked actions within the tracking period. This field is also null if the report was generated
   * at the service level and not the action level. For more information, see the Granularity field
   * in GenerateServiceLastAccessedDetails.
   */
  trackedActionsLastAccessed?: TrackedActionLastAccessed[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceLastAccessedSchema: Schema<ServiceLastAccessed> = s.object<ServiceLastAccessed>(
  {
    serviceName: s.string(),
    lastAuthenticated: s.optional(s.dateTime()),
    serviceNamespace: s.string(),
    lastAuthenticatedEntity: s.optional(s.string()),
    lastAuthenticatedRegion: s.optional(s.string()),
    totalAuthenticatedEntities: s.optional(s.int()),
    trackedActionsLastAccessed: s.optional(s.array(s.lazy(() => trackedActionLastAccessedSchema))),
    _keysMap: {
      serviceName: "ServiceName",
      lastAuthenticated: "LastAuthenticated",
      serviceNamespace: "ServiceNamespace",
      lastAuthenticatedEntity: "LastAuthenticatedEntity",
      lastAuthenticatedRegion: "LastAuthenticatedRegion",
      totalAuthenticatedEntities: "TotalAuthenticatedEntities",
      trackedActionsLastAccessed: "TrackedActionsLastAccessed",
    },
  },
  { additionalProperties: s.json() },
);
