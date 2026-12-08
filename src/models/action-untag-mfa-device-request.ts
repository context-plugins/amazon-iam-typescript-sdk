import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUntagMfaDeviceRequest = {
  /** @default "UntagMFADevice" */
  action?: "UntagMFADevice";
  /** @default "2010-05-08" */
  version?: "2010-05-08";
  /**
   * The unique identifier for the IAM virtual MFA device from which you want to remove tags. For
   * virtual MFA devices, the serial number is the same as the ARN. This parameter allows (through
   * its regex pattern) a string of characters consisting of upper and lowercase alphanumeric
   * characters with no spaces. You can also include any of the following characters: _+=,.@-
   */
  serialNumber: string;
  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from
   * the specified instance profile.
   */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUntagMfaDeviceRequestSchema: Schema<ActionUntagMfaDeviceRequest> =
  s.object<ActionUntagMfaDeviceRequest>(
    {
      action: s.defaulted(s.literal("UntagMFADevice"), "UntagMFADevice"),
      version: s.defaulted(s.literal("2010-05-08"), "2010-05-08"),
      serialNumber: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        serialNumber: "SerialNumber",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
