import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the parameter. Valid values are String, StringList, Number, NumberList, Arn, and
 * ArnList.
 */
export const TypeAwsIdentityAndAccessManagementOperationsApi = {
  String: "String",
  StringList: "StringList",
  Number: "Number",
  NumberList: "NumberList",
  Arn: "Arn",
  ArnList: "ArnList",
} as const;
export type TypeAwsIdentityAndAccessManagementOperationsApi =
  | (typeof TypeAwsIdentityAndAccessManagementOperationsApi)[keyof typeof TypeAwsIdentityAndAccessManagementOperationsApi]
  | (string & {});

export const typeAwsIdentityAndAccessManagementOperationsApiSchema: EnumSchema<TypeAwsIdentityAndAccessManagementOperationsApi> =
  s.enumOf<TypeAwsIdentityAndAccessManagementOperationsApi>(TypeAwsIdentityAndAccessManagementOperationsApi);
