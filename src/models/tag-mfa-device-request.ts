import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagMfaDeviceRequest = {
  /**
   * The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual
   * MFA devices, the serial number is the same as the ARN. This parameter allows (through its regex
   * pattern) a string of characters consisting of upper and lowercase alphanumeric characters with
   * no spaces. You can also include any of the following characters: _+=,.@-
   */
  serialNumber: string;
  /**
   * The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a
   * key name and an associated value.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagMfaDeviceRequestSchema: Schema<TagMfaDeviceRequest> = s.object<TagMfaDeviceRequest>(
  {
    serialNumber: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      serialNumber: "SerialNumber",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
