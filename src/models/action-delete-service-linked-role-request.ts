import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteServiceLinkedRoleRequest = {
  /** @default "DeleteServiceLinkedRole" */
  action?: "DeleteServiceLinkedRole";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /** The name of the service-linked role to be deleted. */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteServiceLinkedRoleRequestSchema: Schema<ActionDeleteServiceLinkedRoleRequest> =
  s.object<ActionDeleteServiceLinkedRoleRequest>(
    {
      action: s.defaulted(s.literal("DeleteServiceLinkedRole"), "DeleteServiceLinkedRole"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      roleName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
