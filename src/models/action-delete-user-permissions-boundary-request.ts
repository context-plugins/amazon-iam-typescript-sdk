import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteUserPermissionsBoundaryRequest = {
  /** @default "DeleteUserPermissionsBoundary" */
  action?: "DeleteUserPermissionsBoundary";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions
   * boundary.
   */
  userName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteUserPermissionsBoundaryRequestSchema: Schema<ActionDeleteUserPermissionsBoundaryRequest> =
  s.object<ActionDeleteUserPermissionsBoundaryRequest>(
    {
      action: s.defaulted(s.literal("DeleteUserPermissionsBoundary"), "DeleteUserPermissionsBoundary"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      userName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
