import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type AcquireRoleResponse = {
  role: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acquireRoleResponseSchema: Schema<AcquireRoleResponse> = s.object<AcquireRoleResponse>(
  {
    role: roleSchema,
    _keysMap: {
      role: "Role",
    },
  },
  { additionalProperties: s.json() },
);
