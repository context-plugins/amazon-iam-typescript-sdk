import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateRoleDescriptionRequest = {
  /** The name of the role that you want to modify. */
  roleName: string;
  /** The new description that you want to apply to the specified role. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoleDescriptionRequestSchema: Schema<UpdateRoleDescriptionRequest> =
  s.object<UpdateRoleDescriptionRequest>(
    {
      roleName: s.string(),
      description: s.string(),
      _keysMap: {
        roleName: "RoleName",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
