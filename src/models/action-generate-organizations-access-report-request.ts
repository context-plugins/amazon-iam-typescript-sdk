import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGenerateOrganizationsAccessReportRequest = {
  /** @default "GenerateOrganizationsAccessReport" */
  action?: "GenerateOrganizationsAccessReport";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The path of the Organizations entity (root, OU, or account). You can build an entity path using
   * the known structure of your organization. For example, assume that your account ID is
   * 123456789012 and its parent OU ID is ou-rge0-awsabcde. The organization root ID is
   * r-f6g7h8i9j0example and your organization ID is o-a1b2c3d4e5. Your entity path is
   * o-a1b2c3d4e5/r-f6g7h8i9j0example/ou-rge0-awsabcde/123456789012.
   */
  entityPath: string;
  /**
   * The identifier of the Organizations service control policy (SCP). This parameter is optional.
   * This ID is used to generate information about when an account principal that is limited by the
   * SCP attempted to access an Amazon Web Services service.
   */
  organizationsPolicyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGenerateOrganizationsAccessReportRequestSchema: Schema<ActionGenerateOrganizationsAccessReportRequest> =
  s.object<ActionGenerateOrganizationsAccessReportRequest>(
    {
      action: s.defaulted(
        s.literal("GenerateOrganizationsAccessReport"),
        "GenerateOrganizationsAccessReport",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      entityPath: s.string(),
      organizationsPolicyId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        entityPath: "EntityPath",
        organizationsPolicyId: "OrganizationsPolicyId",
      },
    },
    { additionalProperties: s.json() },
  );
