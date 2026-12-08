import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data type of the value (or values) specified in the ContextKeyValues parameter. */
export const ContextKeyType = {
  String: "string",
  StringList: "stringList",
  Numeric: "numeric",
  NumericList: "numericList",
  Boolean: "boolean",
  BooleanList: "booleanList",
  Ip: "ip",
  IpList: "ipList",
  Binary: "binary",
  BinaryList: "binaryList",
  Date: "date",
  DateList: "dateList",
} as const;
export type ContextKeyType = (typeof ContextKeyType)[keyof typeof ContextKeyType] | (string & {});

export const contextKeyTypeSchema: EnumSchema<ContextKeyType> = s.enumOf<ContextKeyType>(ContextKeyType);
