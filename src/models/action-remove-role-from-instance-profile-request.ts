import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionRemoveRoleFromInstanceProfileRequest = {
  /** @default "RemoveRoleFromInstanceProfile" */
  action?: "RemoveRoleFromInstanceProfile";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name of the instance profile to update. This parameter allows (through its regex pattern) a
   * string of characters consisting of upper and lowercase alphanumeric characters with no spaces.
   * You can also include any of the following characters: _+=,.@-
   */
  instanceProfileName: string;
  /**
   * The name of the role to remove. This parameter allows (through its regex pattern) a string of
   * characters consisting of upper and lowercase alphanumeric characters with no spaces. You can
   * also include any of the following characters: _+=,.@-
   */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRemoveRoleFromInstanceProfileRequestSchema: Schema<ActionRemoveRoleFromInstanceProfileRequest> =
  s.object<ActionRemoveRoleFromInstanceProfileRequest>(
    {
      action: s.defaulted(s.literal("RemoveRoleFromInstanceProfile"), "RemoveRoleFromInstanceProfile"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      instanceProfileName: s.string(),
      roleName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceProfileName: "InstanceProfileName",
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
