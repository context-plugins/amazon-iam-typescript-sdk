import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsIdentityAndAccessManagementServiceLastAccessedDetailApiSchema,
  type TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi,
} from "./type-aws-identity-and-access-management-service-last-accessed-detail-api.js";

export type EntityInfo = {
  arn: string;
  /** The name of the entity (user or role). */
  name: string;
  /** The type of entity (user or role). */
  type: TypeAwsIdentityAndAccessManagementServiceLastAccessedDetailApi;
  /** The identifier of the entity (user or role). */
  id: string;
  /**
   * The path to the entity (user or role). For more information about paths, see IAM identifiers in
   * the IAM User Guide.
   */
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityInfoSchema: Schema<EntityInfo> = s.object<EntityInfo>(
  {
    arn: s.string(),
    name: s.string(),
    type: typeAwsIdentityAndAccessManagementServiceLastAccessedDetailApiSchema,
    id: s.string(),
    path: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      type: "Type",
      id: "Id",
      path: "Path",
    },
  },
  { additionalProperties: s.json() },
);
