import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateRoleDescriptionRequest = {
  /** @default "UpdateRoleDescription" */
  action?: "UpdateRoleDescription";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The name of the role that you want to modify. */
  roleName: string;
  /** The new description that you want to apply to the specified role. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateRoleDescriptionRequestSchema: Schema<ActionUpdateRoleDescriptionRequest> =
  s.object<ActionUpdateRoleDescriptionRequest>(
    {
      action: s.defaulted(s.literal("UpdateRoleDescription"), "UpdateRoleDescription"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      description: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
