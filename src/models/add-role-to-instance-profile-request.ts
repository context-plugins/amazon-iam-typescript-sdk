import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddRoleToInstanceProfileRequest = {
  /**
   * The name of the instance profile to update. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  instanceProfileName: string;
  /**
   * The name of the role to add. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addRoleToInstanceProfileRequestSchema: Schema<AddRoleToInstanceProfileRequest> =
  s.object<AddRoleToInstanceProfileRequest>(
    {
      instanceProfileName: s.string(),
      roleName: s.string(),
      _keysMap: {
        instanceProfileName: "InstanceProfileName",
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
