import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OrganizationsDecisionDetail = {
  /**
   * Specifies whether the simulated operation is allowed by the Organizations service control
   * policies that impact the simulated user's account.
   */
  allowedByOrganizations?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const organizationsDecisionDetailSchema: Schema<OrganizationsDecisionDetail> =
  s.object<OrganizationsDecisionDetail>(
    {
      allowedByOrganizations: s.optional(s.boolean()),
      _keysMap: {
        allowedByOrganizations: "AllowedByOrganizations",
      },
    },
    { additionalProperties: s.json() },
  );
