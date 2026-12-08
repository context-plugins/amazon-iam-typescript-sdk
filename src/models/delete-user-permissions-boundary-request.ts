import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPermissionsBoundaryRequest = {
  /**
   * The name (friendly name, not ARN) of the IAM user from which you want to remove the permissions
   * boundary.
   */
  userName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPermissionsBoundaryRequestSchema: Schema<DeleteUserPermissionsBoundaryRequest> =
  s.object<DeleteUserPermissionsBoundaryRequest>(
    {
      userName: s.string(),
      _keysMap: {
        userName: "UserName",
      },
    },
    { additionalProperties: s.json() },
  );
