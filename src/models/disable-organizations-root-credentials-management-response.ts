import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enabledFeatureSchema, type EnabledFeature } from "./enabled-feature.js";

export type DisableOrganizationsRootCredentialsManagementResponse = {
  /** The unique identifier (ID) of an organization. */
  organizationId?: string;
  /** The features enabled for centralized root access for member accounts in your organization. */
  enabledFeatures?: EnabledFeature[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableOrganizationsRootCredentialsManagementResponseSchema: Schema<DisableOrganizationsRootCredentialsManagementResponse> =
  s.object<DisableOrganizationsRootCredentialsManagementResponse>(
    {
      organizationId: s.optional(s.string()),
      enabledFeatures: s.optional(s.array(s.lazy(() => enabledFeatureSchema))),
      _keysMap: {
        organizationId: "OrganizationId",
        enabledFeatures: "EnabledFeatures",
      },
    },
    { additionalProperties: s.json() },
  );
