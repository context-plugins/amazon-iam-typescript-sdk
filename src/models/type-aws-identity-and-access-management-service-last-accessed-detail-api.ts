import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of entity (user or role). */
export const TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi = {
  User: "USER",
  Role: "ROLE",
  Group: "GROUP",
} as const;
export type TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi =
  | (typeof TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi)[keyof typeof TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi]
  | (string & {});

export const typeAwsIdentityAndAccessManagementServiceLastAccessedDetailApiSchema: EnumSchema<TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi> =
  s.enumOf<TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi>(
    TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi,
  );
