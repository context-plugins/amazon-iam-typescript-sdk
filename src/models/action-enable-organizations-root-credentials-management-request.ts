import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableOrganizationsRootCredentialsManagementRequest = {
  /** @default "EnableOrganizationsRootCredentialsManagement" */
  action?: "EnableOrganizationsRootCredentialsManagement";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableOrganizationsRootCredentialsManagementRequestSchema: Schema<ActionEnableOrganizationsRootCredentialsManagementRequest> =
  s.object<ActionEnableOrganizationsRootCredentialsManagementRequest>(
    {
      action: s.defaulted(
        s.literal("EnableOrganizationsRootCredentialsManagement"),
        "EnableOrganizationsRootCredentialsManagement",
      ),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
