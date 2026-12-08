import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateRoleRequest = {
  /** @default "UpdateRole" */
  action?: "UpdateRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The name of the role that you want to modify. */
  roleName: string;
  /** The new description that you want to apply to the specified role. */
  description?: string;
  /**
   * The maximum session duration (in seconds) that you want to set for the specified role. If you
   * do not specify a value for this setting, the default value of one hour is applied. This setting
   * can have a value from 1 hour to 12 hours. Anyone who assumes the role from the CLI or API can
   * use the DurationSeconds API parameter or the duration-seconds CLI parameter to request a longer
   * session. The MaxSessionDuration setting determines the maximum duration that can be requested
   * using the DurationSeconds parameter. If users don't specify a value for the DurationSeconds
   * parameter, their security credenti
   */
  maxSessionDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateRoleRequestSchema: Schema<ActionUpdateRoleRequest> =
  s.object<ActionUpdateRoleRequest>(
    {
      action: s.defaulted(s.literal("UpdateRole"), "UpdateRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      description: s.optional(s.string()),
      maxSessionDuration: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
        description: "Description",
        maxSessionDuration: "MaxSessionDuration",
      },
    },
    { additionalProperties: s.json() },
  );
