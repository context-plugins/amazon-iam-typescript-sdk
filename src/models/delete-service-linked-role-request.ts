import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteServiceLinkedRoleRequest = {
  /** The name of the service-linked role to be deleted. */
  roleName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteServiceLinkedRoleRequestSchema: Schema<DeleteServiceLinkedRoleRequest> =
  s.object<DeleteServiceLinkedRoleRequest>(
    {
      roleName: s.string(),
      _keysMap: {
        roleName: "RoleName",
      },
    },
    { additionalProperties: s.json() },
  );
