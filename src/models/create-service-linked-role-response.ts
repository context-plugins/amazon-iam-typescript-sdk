import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type CreateServiceLinkedRoleResponse = {
  role?: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createServiceLinkedRoleResponseSchema: Schema<CreateServiceLinkedRoleResponse> =
  s.object<CreateServiceLinkedRoleResponse>(
    {
      role: s.optional(s.lazy(() => roleSchema)),
      _keysMap: {
        role: "Role",
      },
    },
    { additionalProperties: s.json() },
  );
