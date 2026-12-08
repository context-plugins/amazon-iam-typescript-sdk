import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleTemplateVersionSchema, type RoleTemplateVersion } from "./role-template-version.js";

export type GetRoleTemplateVersionResponse = {
  roleTemplateVersion: RoleTemplateVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoleTemplateVersionResponseSchema: Schema<GetRoleTemplateVersionResponse> =
  s.object<GetRoleTemplateVersionResponse>(
    {
      roleTemplateVersion: roleTemplateVersionSchema,
      _keysMap: {
        roleTemplateVersion: "RoleTemplateVersion",
      },
    },
    { additionalProperties: s.json() },
  );
