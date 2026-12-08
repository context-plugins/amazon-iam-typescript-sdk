import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsIdentityAndAccessManagementOperationsApiSchema,
  type TypeAwsIdentityAndAccessManagementOperationsApi,
} from "./type-aws-identity-and-access-management-operations-api.js";

export type ParameterDefinition = {
  /** The name of the parameter. */
  name: string;
  /**
   * The data type of the parameter. Valid values are String, StringList, Number, NumberList, Arn,
   * and ArnList.
   */
  type: TypeAwsIdentityAndAccessManagementOperationsApi;
  /** An optional subtype that further constrains the values that are allowed for the parameter. */
  subType?: string;
  /** A description of the parameter. */
  description?: string;
  /**
   * Specifies whether you must supply a value for the parameter when you create a role from the
   * template.
   */
  isRequired?: boolean;
  /** The value that the service uses for the parameter when you do not supply one. */
  defaultValue?: string;
  /** Specifies whether you can change the parameter value after you create the role. */
  immutable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterDefinitionSchema: Schema<ParameterDefinition> = s.object<ParameterDefinition>(
  {
    name: s.string(),
    type: typeAwsIdentityAndAccessManagementOperationsApiSchema,
    subType: s.optional(s.string()),
    description: s.optional(s.string()),
    isRequired: s.optional(s.boolean()),
    defaultValue: s.optional(s.string()),
    immutable: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      type: "Type",
      subType: "SubType",
      description: "Description",
      isRequired: "IsRequired",
      defaultValue: "DefaultValue",
      immutable: "Immutable",
    },
  },
  { additionalProperties: s.json() },
);
