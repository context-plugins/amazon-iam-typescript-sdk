import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetSessionTokenRequest = {
  /** @default "GetSessionToken" */
  action?: "GetSessionToken";
  /** @default "2011-06-15" */
  version?: "2011-06-15";
  /**
   * The duration, in seconds, that the credentials should remain valid. Acceptable durations for
   * IAM user sessions range from 900 seconds (15 minutes) to 129,600 seconds (36 hours), with
   * 43,200 seconds (12 hours) as the default. Sessions for Amazon Web Services account owners are
   * restricted to a maximum of 3,600 seconds (one hour). If the duration is longer than one hour,
   * the session for Amazon Web Services account owners defaults to one hour.
   */
  durationSeconds?: number;
  /**
   * The identification number of the MFA device that is associated with the IAM user who is making
   * the GetSessionToken call. Specify this value if the IAM user has a policy that requires MFA
   * authentication. The value is either the serial number for a hardware device (such as
   * GAHT12345678) or an Amazon Resource Name (ARN) for a virtual device (such as
   * arn:aws:iam::123456789012:mfa/user). You can find the device for an IAM user by going to the
   * Amazon Web Services Management Console and viewing the user's security credentials. The regex
   * used to validate this parameter is a string of characters consis
   */
  serialNumber?: string;
  /**
   * The value provided by the MFA device, if MFA is required. If any policy requires the IAM user
   * to submit an MFA code, specify this value. If MFA authentication is required, the user must
   * provide a code when requesting a set of temporary security credentials. A user who fails to
   * provide the code receives an "access denied" response when requesting resources that require
   * MFA authentication. The format for this parameter, as described by its regex pattern, is a
   * sequence of six numeric digits.
   */
  tokenCode?: string;
  minimumSessionTokenSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetSessionTokenRequestSchema: Schema<ActionGetSessionTokenRequest> =
  s.object<ActionGetSessionTokenRequest>(
    {
      action: s.defaulted(s.literal("GetSessionToken"), "GetSessionToken"),
      version: s.defaulted(s.literal("2011-06-15"), "2011-06-15"),
      durationSeconds: s.optional(s.int()),
      serialNumber: s.optional(s.string()),
      tokenCode: s.optional(s.string()),
      minimumSessionTokenSize: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        durationSeconds: "DurationSeconds",
        serialNumber: "SerialNumber",
        tokenCode: "TokenCode",
        minimumSessionTokenSize: "MinimumSessionTokenSize",
      },
    },
    { additionalProperties: s.json() },
  );
